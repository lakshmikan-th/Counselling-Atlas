(() => {
const prompts = {
  "Major depressive disorder · single episode": [
    "A child may seem irritable, stop playing or pull away from friends. Ask what has changed at home and school.",
    "Has there been a clear change lasting most days? Ask about past periods of unusually high energy, physical illness and recent losses.",
    "https://www.nimh.nih.gov/health/publications/depression"
  ],
  "Generalised anxiety disorder · GAD": [
    "Children may keep asking if they got things right, worry about school or have frequent stomach aches.",
    "What does the worry cover, how long has it been happening and what does it get in the way of?",
    "https://www.nimh.nih.gov/health/publications/generalized-anxiety-disorder-gad"
  ],
  "Panic disorder": [
    "A child may describe scary body feelings without being able to name the fear.",
    "One attack alone does not establish panic disorder. New severe chest pain, fainting or breathing difficulty needs urgent medical attention.",
    "https://www.nimh.nih.gov/health/publications/panic-disorder-when-fear-overwhelms"
  ],
  "Attention-deficit/hyperactivity disorder · ADHD": [
    "Compare with children at a similar developmental stage. Ask about play, classroom routines and home life.",
    "Look for a pattern since childhood in more than one setting. In adults, ask about appointments, work and home routines. Also check sleep, anxiety and learning needs.",
    "https://www.nimh.nih.gov/health/publications/attention-deficit-hyperactivity-disorder-what-you-need-to-know"
  ],
  "Autism spectrum disorder · ASD": [
    "Explore play, gestures, communication and how the child handles changes. Let them show you in their preferred way.",
    "Ask about early development, different settings, strengths and support needs. Social effort can be hard to see from the outside. One behaviour alone tells very little.",
    "https://www.nimh.nih.gov/health/statistics/autism-spectrum-disorder-asd"
  ],
  "Obsessive-compulsive disorder · OCD": [
    "Children may need a routine repeated until it feels right and may find it hard to explain why.",
    "What happens if the person delays the ritual? Clarify the difference between an unwanted thought and an intention. Check safety directly when relevant.",
    "https://www.nimh.nih.gov/health/publications/obsessive-compulsive-disorder-when-unwanted-thoughts-or-repetitive-behaviors-take-over"
  ],
  "Post-traumatic stress disorder · PTSD": [
    "Children may show changes in play, sleep or separation from a trusted adult. Avoid pressing for details.",
    "Start with current safety. Ask about timing and impact with permission. The two manuals group symptoms differently, so check the relevant requirements.",
    "https://www.nimh.nih.gov/health/publications/post-traumatic-stress-disorder-ptsd"
  ],
  "Bipolar I disorder": [
    "Look for a clear change from the young person’s usual behaviour. Irritability alone is too broad a clue.",
    "Ask when the change started and ended, what others noticed and how judgement was affected. Seek urgent assessment for severe agitation, unsafe behaviour or loss of contact with reality.",
    "https://www.nimh.nih.gov/health/publications/bipolar-disorder"
  ],
  "Schizophrenia": [
    "Ask about development, imagination, sleep and context. Seek specialist input for new or distressing experiences.",
    "Psychosis can have many causes. Check culture, sleep, medicines, substances and physical health. Seek prompt assessment for new symptoms and emergency help for immediate danger or sudden confusion.",
    "https://www.nimh.nih.gov/health/publications/understanding-psychosis"
  ],
  "Borderline personality disorder · BPD": [
    "Avoid drawing personality conclusions from a young person’s distress. Seek a developmentally informed specialist assessment.",
    "Explore patterns over time and across relationships. A single crisis cannot establish this. ICD-11 uses a severity assessment and an optional pattern description.",
    "https://www.nimh.nih.gov/health/publications/borderline-personality-disorder"
  ],
  "Anorexia nervosa": [
    "Ask about growth, changes at meals, sensory needs and fears around eating with appropriate caregiver input.",
    "These signs span several conditions. Check physical health promptly. Fainting or severe weakness needs urgent medical assessment.",
    "https://www.nimh.nih.gov/health/publications/eating-disorders"
  ],
  "Substance use disorders · overall pattern": [
    "Ask without blame about school, peers, safety and access to support. Explain the limits of privacy.",
    "Check what was used, how much, how often and when it was last used. Possible overdose or severe withdrawal needs emergency medical care.",
    "https://www.psychiatry.org/patients-families/addiction/what-is-addiction"
  ],
  "Insomnia disorder": [
    "Ask about bedtime routines, night waking, daytime behaviour and how much sleep is typical for the child’s age.",
    "Check sleep opportunity, shift work, pain, medicines and breathing during sleep. Distinguish feeling tired from needing very little sleep and feeling energetic.",
    "https://www.nhlbi.nih.gov/health/insomnia/symptoms"
  ],
  "Major neurocognitive disorder · dementia": [
    "For children, ask about learning and any loss of previously acquired skills. Seek paediatric assessment for a loss of skills.",
    "Compare with the person’s previous abilities. Check hearing, mood, sleep and medicines. Sudden confusion or new weakness is a medical emergency.",
    "https://www.who.int/news-room/fact-sheets/detail/dementia"
  ]
};

const normalise = value => value.toLowerCase()
  .replace(/iz(e|ed|ation|ing)/g, 'is$1')
  .replace(/behavio(u?)r/g, 'behaviour')
  .replace(/apnea/g, 'apnoea')
  .replace(/[^a-z0-9]+/g, ' ').trim();

const sections = window.atlasComparisons;
const rows = sections.flatMap(([group, entries]) => entries.map(([title, dsm, icd]) => ({
  group, title, dsm, icd,
  name: normalise(title),
  keywords: normalise([group, title, dsm, icd].join(' '))
})));

function element(parent, tag, text, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  parent.append(node);
  return node;
}

function reference(parent, title, href) {
  const link = element(parent, 'a', title);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}

function addComparison(table, row) {
  const body = element(table, 'tbody');
  const heading = element(element(body, 'tr'), 'th', row.title);
  heading.colSpan = 2;
  heading.scope = 'rowgroup';
  const cells = element(body, 'tr');
  element(cells, 'td', row.dsm);
  element(cells, 'td', row.icd);
  const help = prompts[row.title];
  if (help) {
    const note = element(element(body, 'tr'), 'td', '', 'compareNotes');
    note.colSpan = 2;
    const more = element(note, 'details');
    element(more, 'summary', 'Age and questions to explore');
    element(more, 'p', help[0]);
    element(more, 'p', help[1]);
    reference(more, 'Read more about symptoms', help[2]);
  }
}

window.symptomGuide = function(parent, context) {
  const section = element(parent, 'section', '', 'symptomGuide');
  element(section, 'h2', 'DSM-5-TR and ICD-11 symptoms');
  const safety = element(section, 'strong', 'Address immediate safety and medical needs before reviewing symptoms.');
  element(section, 'p', 'Compare signs, timing and impact. These summaries support clinical judgement. Check the full requirements and other possible causes before diagnosing.');
  const ageCue = element(section, 'p', '', 'ageCue');
  const filters = element(section, 'div', '', 'symptomFilters');
  const query = element(element(filters, 'label', 'Disorder or symptom'), 'input');
  query.type = 'search';
  query.placeholder = 'Search by name or symptom';
  const group = element(element(filters, 'label', 'Topic'), 'select');
  group.add(new Option('All topics', ''));
  for (const [name] of sections) group.add(new Option(name, name));
  const tools = element(section, 'div', '', 'comparisonCount');
  const count = element(tools, 'span');
  count.setAttribute('role', 'status');
  const reset = element(tools, 'button', 'Show all');
  reset.type = 'button';
  const viewport = element(section, 'div', '', 'comparisonScroll');
  viewport.tabIndex = 0;
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', 'Clinical comparisons');
  const table = element(viewport, 'table');
  table.setAttribute('aria-label', 'Disorder symptoms by manual');
  const header = element(element(table, 'thead'), 'tr');
  for (const title of ['DSM-5-TR', 'ICD-11']) element(header, 'th', title).scope = 'col';
  const empty = element(section, 'p', 'Try a shorter term or choose another topic.');
  const sources = element(section, 'details', '', 'manualSources');
  element(sources, 'summary', 'Clinical sources');
  const links = element(sources, 'div', '', 'manualLinks');
  reference(links, 'APA · DSM-5-TR', 'https://www.psychiatry.org/dsm');
  reference(links, 'APA · Symptoms by condition', 'https://www.psychiatry.org/patients-families');
  reference(links, 'WHO · ICD-11 clinical guide', 'https://www.who.int/publications/i/item/9789240077263');
  reference(links, 'WHO · ICD-11 browser', 'https://icd.who.int/browse/');
  reference(links, 'First et al. · Differences between the classifications', 'https://pubmed.ncbi.nlm.nih.gov/33432742/');

  const status = element(section, 'details', '', 'diagnosisRecord');
  element(status, 'summary', 'Diagnosis recorded by the clinician');
  const state = element(element(status, 'label', 'Current status'), 'select');
  for (const value of ['Not assessed','Under assessment','Previously diagnosed','Clinician confirmed']) {
    state.add(new Option(value));
  }
  const record = element(element(status, 'label', 'Diagnosis and source, if known'), 'textarea');
  record.rows = 2;

  function filter() {
    const value = normalise(query.value);
    const terms = value.split(' ').filter(Boolean);
    const matches = rows.filter(row => (!group.value || group.value === row.group) &&
      terms.every(term => ['ocd','ptsd','asd','bpd','gad','odd','bed','did'].includes(term)
        ? row.keywords.split(' ').includes(term)
        : row.keywords.includes(term)));
    if (value) matches.sort((a, b) => Number(b.name.includes(value)) - Number(a.name.includes(value)));
    const fragment = document.createDocumentFragment();
    for (const row of matches) addComparison(fragment, row);
    table.replaceChildren(table.tHead, fragment);
    viewport.scrollTop = 0;
    reset.hidden = !query.value && !group.value;
    viewport.hidden = !matches.length;
    empty.hidden = !!matches.length;
    count.textContent = matches.length + ' of ' + rows.length + ' comparisons';
  }

  // Reference searches are independent of the training case and its safety checks.
  filters.addEventListener('input', event => event.stopPropagation());
  filters.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target === query) event.preventDefault();
  });
  query.oninput = filter;
  group.onchange = filter;
  reset.onclick = () => {
    query.value = group.value = '';
    filter();
    query.focus({preventScroll:true});
  };
  function update(c) {
    safety.hidden = !c.crisis;
    ageCue.hidden = !c.minor && c.b !== 5;
    ageCue.textContent = c.minor
      ? 'For a young person, check changes in play, learning, friendships and home life against their developmental stage.'
      : 'For older adults, compare with usual independence. Sudden confusion requires emergency medical care.';
  }
  filter();
  update(context);
  return update;
};
})();
