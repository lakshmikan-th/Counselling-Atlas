(() => {
  const search = document.querySelector('#pdf-query');
  const topics = document.querySelector('#pdf-topic');
  const results = document.querySelector('#pdf-results');
  const more = document.querySelector('#pdf-more');
  let limit = 16;
  for (const topic of [...new Set(pdfWorksheets.map(row => row.topic))].sort()) {
    topics.add(new Option(topic, topic));
  }
  function render() {
    const words = search.value.trim().toLowerCase().split(/\s+/);
    const matches = pdfWorksheets.filter(row => {
      const text = [row.title, row.source, row.topic].join(' ').toLowerCase();
      return (!topics.value || topics.value === row.topic) && words.every(word => text.includes(word));
    });
    results.replaceChildren(...matches.slice(0,limit).map(row => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.textContent = row.title;
      link.href = row.url;
      link.rel = 'noopener noreferrer';
      const details = document.createElement('small');
      details.textContent = row.topic + ' · ' + row.source + ' · PDF';
      item.append(link, details);
      return item;
    }));
    document.querySelector('#pdf-count').textContent = matches.length ? 'Showing ' + results.children.length + ' of ' + matches.length + ' worksheets' : 'No matches. Try another search or select All topics.';
    more.hidden = limit >= matches.length;
  }
  function filter() { limit = 16; render(); }
  search.addEventListener('input',filter);
  topics.addEventListener('change',filter);
  more.addEventListener('click',() => { limit += 16; render(); });
  render();
})();
