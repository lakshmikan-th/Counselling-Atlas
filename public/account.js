(() => {
  'use strict';
  const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('atlas-account') : null;
  let account = null;
  let saved = new Set();
  let state = 'checking';
  let requestNumber = 0;
  let changing = false;
  let feedback = '';

  // The previous site had one unowned list per browser. Never merge on login.
  function olderSaves() {
    try {
      const raw = localStorage.getItem('atlas-saved');
      const previous = JSON.parse(raw || '[]');
      if (!Array.isArray(previous)) return null;
      const ids = data.filter(t => previous.includes(t.name)).map(t => slug(t.name));
      return ids.length ? { raw, ids } : null;
    } catch {
      return null;
    }
  }

  function renderControl() {
    const slot = $('saveControl');
    if (!slot || !current?.t) return;
    const technique = current.t;
    const id = slug(technique.name);
    const guest = state === 'guest';
    const control = document.createElement(guest ? 'a' : 'button');
    slot.replaceChildren(control);
    if (guest) {
      control.className = 'authLink';
      control.target = '_top';
      control.href = '/signin-with-chatgpt?return_to=' + encodeURIComponent('/#' + routeFor(technique));
      control.textContent = 'Sign in to save';
      control.title = 'Sign in with your ChatGPT email and return to this guide';
    } else {
      control.type = 'button';
      control.id = 'save';
      control.disabled = changing || state === 'checking';
      if (state === 'error') {
        control.textContent = 'Retry saved techniques';
        control.onclick = refresh;
      } else if (state === 'checking' || changing) {
        control.textContent = changing ? 'Updating…' : 'Checking account…';
      } else {
        const selected = saved.has(id);
        control.textContent = selected ? 'Remove from saved' : 'Save technique';
        control.onclick = () => change([id], !selected);
      }
    }
    if (feedback) {
      const message = document.createElement('small');
      message.setAttribute('role', 'status');
      message.textContent = feedback;
      slot.append(message);
    }
  }

  function render() {
    const signedIn = state === 'signed-in';
    const guest = state === 'guest';
    const error = state === 'error';
    $('signIn').hidden = !guest;
    $('signedIn').hidden = !signedIn;
    $('retryAccount').hidden = $('retrySaved').hidden = !error;
    $('accountEmail').textContent = account?.email || '';
    $('count').textContent = signedIn ? String(saved.size) : '';
    $('savedSignIn').hidden = !guest;
    $('legacySaves').hidden = !signedIn || !olderSaves();
    $('moveSaves').disabled = changing;
    $('savedList').innerHTML = signedIn
      ? data.filter(t => saved.has(slug(t.name))).map(chip).join('')
      : '';
    let message = 'Checking your account…';
    if (guest) message = 'Sign in with your email through ChatGPT to save techniques across devices. Case text and therapist notes stay on this page.';
    if (error) message = 'Couldn’t load your saved techniques. Check your connection and try again.';
    if (signedIn) message = saved.size
      ? 'Saved to your account. Select a technique to open it.'
      : 'Open a technique and choose Save technique to keep it here.';
    $('savedMessage').textContent = feedback || message;
    renderControl();
  }

  function clearAccount(next) {
    account = null;
    saved.clear();
    state = next;
    feedback = '';
    changing = false;
    $('signedIn').open = false;
    render();
  }

  async function request(change) {
    const sequence = ++requestNumber;
    // Only catalogue IDs and the requested action ever enter the request body.
    const options = {
      cache: 'no-store',
      credentials: 'same-origin',
      redirect: 'error',
      referrerPolicy: 'strict-origin',
      signal: AbortSignal.timeout(15000)
    };
    if (change) {
      options.method = 'POST';
      options.headers = { 'Content-Type': 'application/json', 'X-Atlas-Account': account.tag };
      options.body = JSON.stringify(change);
    }
    try {
      const response = await fetch('/api/saved', options);
      if (sequence !== requestNumber) return false;
      if (response.status === 401) {
        clearAccount('guest');
        return false;
      }
      if (response.status === 409) {
        clearAccount('checking');
        await refresh();
        return false;
      }
      if (!response.ok) throw new Error('Account unavailable');
      const result = await response.json();
      if (sequence !== requestNumber) return false;
      if (!result.account || !result.email || !Array.isArray(result.ids)) throw new Error('Invalid saved list');
      account = { tag: result.account, email: result.email };
      saved = new Set(result.ids);
      state = 'signed-in';
      return true;
    } catch {
      if (sequence === requestNumber) {
        clearAccount('error');
        if (change) feedback = 'Couldn’t confirm this change. Reload your saves to check.';
      }
      return false;
    } finally {
      if (sequence === requestNumber) {
        changing = false;
        render();
      }
    }
  }

  async function refresh() {
    if (document.hidden || changing) return;
    feedback = '';
    await request();
  }

  async function change(ids, selected, legacy = null) {
    if (!account || changing) return;
    changing = true;
    feedback = '';
    render();
    if (!await request({ ids, saved: selected })) return;
    if (legacy && ids.every(id => saved.has(id))) {
      try {
        if (localStorage.getItem('atlas-saved') === legacy.raw) localStorage.removeItem('atlas-saved');
        feedback = 'Earlier techniques added to your account.';
      } catch {
        feedback = 'Saved to your account. The earlier browser copy could not be removed.';
      }
      render();
    }
    channel?.postMessage('refresh');
  }

  $('moveSaves').onclick = () => {
    const previous = olderSaves();
    if (!previous || !account) return;
    if (confirm('Move your older browser saves to ' + account.email + ' and remove the browser copy?')) {
      change(previous.ids, true, previous);
    }
  };
  $('viewSaved').onclick = () => {
    $('signedIn').open = false;
    $('savedDrawer').open = true;
  };
  $('retryAccount').onclick = $('retrySaved').onclick = refresh;
  document.addEventListener('click', event => {
    if (!event.target.closest('#signedIn')) $('signedIn').open = false;
    if (event.defaultPrevented || !event.target.closest('#signOut')) return;
    forget();
    channel?.postMessage('signing-out');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && $('signedIn').open) {
      $('signedIn').open = false;
      $('signedIn').querySelector('summary').focus();
    }
  });

  function forget() {
    ++requestNumber;
    clearAccount('checking');
  }
  // Remove account details before the page can be restored from browser history.
  window.addEventListener('pagehide', forget);
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  document.addEventListener('visibilitychange', () => document.hidden ? forget() : refresh());
  channel?.addEventListener('message', event => {
    if (event.data === 'signing-out') {
      ++requestNumber;
      clearAccount('guest');
    } else if (event.data === 'refresh') refresh();
  });
  window.atlasAccount = { renderControl };
  render();
  refresh();
})();
