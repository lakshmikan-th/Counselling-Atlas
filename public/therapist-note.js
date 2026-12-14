(() => {
  const root = document.querySelector('.noteBuilder');
  root.setAttribute('translate', 'no');
  const toggle = document.getElementById('showNote');
  const ideas = [
    ['Worry', 'Map one worry together. Circle what is within reach today.', 'Notice one worry this week and write down what helped you respond.', 'Which worries took less of your attention?'],
    ['Getting started', 'Choose a task and try its smallest step together.', 'Try the first step once at a time you choose. Notice what helps you start.', 'What helped you get started, and where did you get stuck?'],
    ['Emotions', 'Name a feeling, where it showed up in the body and what you needed.', 'Once this week, draw or write how you felt and what you needed.', 'When was it easier to recognise what you needed?'],
    ['Relationships', 'Practise saying one request in the client’s own words.', 'Write a request you would feel comfortable making. Keep it for our next meeting.', 'How did it feel to put your need into words?'],
    ['Self-criticism', 'Take one self-critical thought and respond as you would to a friend.', 'Try a kinder response once and notice how believable it feels.', 'What words felt both kind and true?'],
    ['Grief', 'Offer a choice of talking about a memory or naming a practical need today.', 'Choose one source of support and note when it feels helpful.', 'What kind of support would you welcome this week?'],
    ['Attention and sensory needs', 'Try a visual checklist or a quieter space. Ask which feels easier.', 'Try one agreed change to a routine and note whether it helped.', 'What made the task easier or more tiring?'],
    ['Play and drawing', 'Invite the child to draw a difficult part of their day and point to where help would fit.', 'Draw one moment that felt easier. Share it next time if you want to.', 'Can you show me what helped in your picture?']
  ];
  root.innerHTML = `
    <div class="noteHead"><h3>Plan the next session</h3><button type="button" class="resetNote">Clear note</button></div>
    <p class="noteHint">Leave out names and identifying details. This draft clears when you leave or reload the page.</p>
    <div class="noteEditor">
      <label>Next session focus<textarea rows="2" placeholder="What does the client want to work on? What will you follow up?"></textarea></label>
      <div class="noteIdeas">
        <label>Find activity ideas<select><option value="">Choose a focus</option></select></label>
        <button type="button" class="useIdea" disabled>Use ideas</button>
      </div>
      <div class="ideaPreview" hidden></div>
      <div class="notePair">
        <label>Try together<textarea rows="3" placeholder="What could you practise in the session?"></textarea></label>
        <label>Home practice · optional<textarea rows="3" placeholder="What feels manageable between sessions?"></textarea></label>
      </div>
      <label>Follow-up question<textarea rows="2" placeholder="What will you ask when you meet again?"></textarea></label>
    </div>
    <dl class="noteSummary" hidden></dl>
    <div class="noteActions"><button type="button" class="previewNote" disabled>Review note</button><span role="status"></span></div>`;
  const find = selector => root.querySelector(selector);
  const editor = find('.noteEditor');
  const fields = [...editor.querySelectorAll('textarea')];
  const picker = find('select');
  const suggestion = find('.ideaPreview');
  const add = find('.useIdea');
  const preview = find('.previewNote');
  const summary = find('.noteSummary');
  const status = find('[role="status"]');
  const labels = fields.map(field => field.parentElement.firstChild.textContent);
  ideas.forEach(([name], index) => picker.add(new Option(name, String(index))));
  function changed() {
    preview.disabled = !fields.some(field => field.value.trim());
    status.textContent = '';
  }
  editor.addEventListener('input', changed);
  picker.onchange = () => {
    suggestion.replaceChildren();
    add.disabled = suggestion.hidden = picker.value === '';
    if (suggestion.hidden) return;
    ideas[picker.value].slice(1).forEach((idea, index) => {
      const line = document.createElement('p');
      const title = document.createElement('strong');
      title.textContent = labels[index + 1];
      line.append(title, idea);
      suggestion.append(line);
    });
  };
  add.onclick = () => {
    const row = ideas[picker.value];
    fields.forEach((field, index) => {
      const idea = row[index];
      if (index === 0 && field.value.trim()) return;
      if (field.value.split('\n').includes(idea)) return;
      field.value = [field.value.trimEnd(), idea].filter(Boolean).join('\n');
    });
    changed();
    status.textContent = 'Ideas added. Edit any line.';
    picker.value = '';
    picker.onchange();
    fields[1].focus();
  };
  function showEditor(editing) {
    editor.hidden = !editing;
    summary.hidden = editing;
    preview.textContent = editing ? 'Review note' : 'Edit note';
    summary.replaceChildren();
    if (editing) return;
    fields.forEach((field, index) => {
      if (!field.value.trim()) return;
      const title = document.createElement('dt');
      const text = document.createElement('dd');
      title.textContent = labels[index];
      text.textContent = field.value;
      summary.append(title, text);
    });
  }
  preview.onclick = () => {
    status.textContent = '';
    showEditor(editor.hidden);
    if (editor.hidden) summary.scrollIntoView({block:'nearest'});
    else fields[0].focus();
  };
  function clear() {
    fields.forEach(field => field.value = '');
    picker.value = '';
    picker.onchange();
    showEditor(true);
    changed();
  }
  find('.resetNote').onclick = () => {
    if (!preview.disabled && !confirm('Clear your therapist note?')) return;
    clear();
    status.textContent = 'Note cleared.';
    fields[0].focus();
  };
  if (toggle) {
    toggle.onclick = () => {
      root.hidden = !root.hidden;
      toggle.setAttribute('aria-expanded', String(!root.hidden));
      if (!root.hidden) root.scrollIntoView({block:'nearest'});
    };
    document.getElementById('caseForm').addEventListener('reset', clear);
  } else {
    document.querySelector('a[href="#habits"]').onclick = () => {
      document.getElementById('habits').open = true;
    };
  }
})();
