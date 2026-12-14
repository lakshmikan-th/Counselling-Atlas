'use strict';
const get = id => document.getElementById(id);
const slug = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const guides = window.techniques;
const byName = new Map(guides.map(t=>[t.name,t]));
const extras = [
 ['CBT triangle','Thought record','What happened in one specific moment?|What went through your mind?|Which emotions did you notice?|What did you do, and how did that affect what happened next?'],
 ['Checking the facts','Evidence checking','What event prompted the emotion?|Which details could someone else observe?|What did you infer? What else could explain the event?|How well do the feeling and its intensity fit what you know?|What response makes sense now?'],
 ['ABC PLEASE weekly planner','PLEASE vulnerability check','What pleasant activity could you plan?|What skill could you practise to build mastery?|Which difficult situation could you cope ahead for?|Review your physical health, meals, substance use, sleep and movement. Which area needs support?|What manageable change will you try?'],
 ['TIPP practice review','Distress action plan','Which TIPP option have you reviewed with your clinician and agreed is safe for you?|When did you recognise it was time to use your plan?|What did you notice before and afterwards?|What additional support did you need?'],
 ['Mindfulness What skills','Mindful noting','Observe one detail of the present moment. What did you notice?|Describe it using factual words.|Participate fully in one activity. What helped you return your attention?'],
 ['RAVEN negotiation planner','Interpersonal role-play','Relax. How will you pause before speaking?|Avoid pressure. Which wording can you change?|Validate. What matters to the other person?|Examine values. What matters to each of you?|Negotiate. Which proposal might work for both people?'],
 ['Six levels of validation','Contextual validation','How can you show full attention?|What could you reflect in their own words?|Which unspoken feeling could you check tentatively?|What in their history helps explain this response?|What makes sense in this situation?|How could you respond genuinely, as an equal?'],
 ['Ending a relationship','Interpersonal decision analysis','What is leading you to consider ending contact?|What matters most to you about this decision?|What safety, practical or support needs affect your options?|What next step feels both safe and within your control?'],
 ['Interpersonal myths','Interpersonal schema revision','What rule do you follow about asking or saying no?|Where did you learn it? When does it fit less well?|What more flexible belief would you like to rehearse?'],
 ['Mindfulness of current thoughts','Leaves on a stream','Which thought showed up?|How did you notice it as a mental event?|Where did your attention go next?|What helped you gently return?']
];
const sheets = [...guides,...extras.map(([name,guide,fields])=>({...byName.get(guide),name,guide,summary:'A guided reflection to complete with your therapist.',steps:fields.split('|')}))].sort((a,b)=>a.name.localeCompare(b.name));
const drafts=new Map();
function el(tag,text,parent){const e=document.createElement(tag);if(text)e.textContent=text;if(parent)parent.append(e);return e;}
function link(parent,label,url){const a=el('a',label,parent);a.href=url;if(url.startsWith('learning.html')){a.rel='noopener'}return a;}
function guideLink(t){return './#t-'+slug(t.guide||t.name);}
function showSheet(){
 const box=get('sheet');box.replaceChildren();const t=sheets.find(t=>t.name===get('sheets').value);if(!t){el('p','No matches. Try a broader search.',box);return;}
 el('small',t.family+' · Atlas practice worksheet',box);el('h2',t.name,box);el('small','Atlas-created reflection sheet. Separate from the linked publisher materials.',box);if(t.special)el('strong','Specialised training required · Use a fictional case with supervision. '+t.pause,box);el('p',t.summary,box);
 const values=drafts.get(t.name)||[];drafts.set(t.name,values);
 [...(t.special?[t.exercise,t.practice,'Which limits or referral needs did your supervisor identify?']:t.steps),'What would you like to remember or try before the next session?'].forEach((prompt,i)=>{
 const field=el('div','',box);field.className='field';const label=el('label',(i+1)+'. '+prompt,field);const input=el('textarea','',field);input.id='answer-'+i;input.rows=2;input.value=values[i]||'';label.htmlFor=input.id;
 input.oninput=()=>{values[i]=input.value};});
 const actions=el('p','',box);el('button','Print blank worksheet',actions).onclick=()=>window.print();actions.append(' · ');link(actions,'Open technique guide',guideLink(t));el('small','Responses stay in this tab until you reload or close it.',box);
}
function listSheets(name){const q=get('lookup').value.toLowerCase().trim(),purpose=get('sheetPurpose').value;const matches=sheets.filter(t=>(!purpose||(purpose==='supervision'?t.special:!t.special&&t.tags.includes(purpose)))&&(t.name+' '+t.family+' '+t.summary).toLowerCase().includes(q));get('sheets').replaceChildren(...matches.map(t=>new Option(t.name,t.name)));if(name)get('sheets').value=name;showSheet();}
if(get('lookup')){
 const purpose=get('sheetPurpose');
 for(const [key,label] of [['Grounding','Settle in the present'],['Cognitive','Explore thoughts'],['Behavioural','Plan a change'],['Emotional','Understand feelings'],['Relational','Work on relationships'],['Values','Clarify priorities'],['Mindfulness','Practise attention'],['supervision','Supervision only']])purpose.add(new Option(label,key));
 purpose.onchange=()=>listSheets();get('lookup').oninput=()=>listSheets();get('sheets').onchange=showSheet;
function readSheetRoute(){if(location.hash.startsWith('#sheet-')){const t=sheets.find(t=>'#sheet-'+slug(t.name)===location.hash);if(t){get('lookup').value='';purpose.value='';listSheets(t.name);get('worksheets').scrollIntoView();}}}
listSheets();readSheetRoute();window.addEventListener('hashchange',readSheetRoute);}
const paths=[
 ['low confidence|self.esteem|self.worth','Positive qualities inventory','A description of specific strengths can help explore global self-judgement.','What would a friend have noticed you doing?'],
 ['reassurance|checking repeatedly','Reflective listening','Clarify what happens before and after checking before selecting an approach.','What does the checking offer, and for how long?'],
 ['shame|guilt|hard on myself','Self-kindness','Explore how the person speaks to themselves after a mistake.','Would compassion feel welcome or uncomfortable?'],
 ['decision|choose between','Interpersonal decision analysis','Compare possible choices and their impact on relationships.','Which options seem possible and safe?'],
 ['study|exam|deadline','Task prioritisation','Check whether workload is the main barrier.','What needs attention first, and what can wait?'],
 ['cannot name|numb|mixed feelings','Emotion labelling','Tentative language may help distinguish feelings.','Would you like to try a word or describe the experience another way?'],
 ['habit|routine','Activity monitoring','Explore the circumstances surrounding a routine.','What tends to happen just before and after?'],
 ['motivation|confidence to change','Confidence ruler','Explore readiness without pushing for change.','What might make a small step feel more possible?'],
 ['bullied|bullying|excluded','Social connections map','Check safety and available support before considering action.','Who would be safe to involve, if anyone?'],
 ['keep saying yes|speak up','Assertive refusal','Check whether a boundary is safe and desired.','What might happen if you declined?'],
 ['racing thoughts|mind wandering','Mindful noting','Practise observing a thought if it feels manageable.','Would labelling it feel helpful?'],
 ['new role|moved away|retirement','Role transition review','Consider what changed and what was lost or gained.','What do you miss most about the earlier role?'],
 ['replay|going over|stuck on|can.t stop thinking','Thought observation pause','A brief label may help the client notice a recurring thought.','Would they like to notice the replay or talk through the event?'],
 ['mindful|distract|focus|concentrat','Mindful listening pause','A sound can offer a short external focus.','Would a listening pause feel useful?'],
 ['anxi|nervous|stress','Mindful breathing','A familiar sensation can serve as an attention anchor.','Would they prefer to focus on breathing or on the room?'],
 ['delay|procrastinat|putting off|puts off|overwhelm|can.t start|avoid.*stud','Graded tasks','The first step may feel too large to begin.','When the task is made smaller, does starting become easier?'],
 ['fail|judg|worthless|stupid|criticis|criticiz|not good enough|perfection','Thought record','A prediction or harsh interpretation may shape the next action.','What went through the client’s mind just before the shift in feeling?'],
 ['worr|what if|overthink|ruminat','Worry tree','Repeated thinking might combine a practical problem with an uncertain future outcome.','Which part could the client act on today?'],
 ['withdraw|low mood|depress|lost interest|unmotivated|stays in bed','Activity monitoring','Changes in routine may have reduced opportunities for connection or enjoyment.','What happens to energy or mood before and after an ordinary activity?'],
 ['argument|conflict|fight|misunderstood|partner|communicat','Communication analysis','The sequence of a conversation may reveal a mismatch between intention and impact.','Could we replay one exchange, including the words each person used?'],
 ['boundary|boundaries|say no|saying no|people.pleas','Assertive refusal','A wish to protect a relationship may compete with a personal limit.','What would feel safe to decline, and what makes that difficult?'],
 ['panic|overwhelm|disconnect|grounding|detached','Feet on the floor','If the client wants help reconnecting to the room, a brief external cue may offer a starting point.','Would attending to contact with the floor feel comfortable right now?'],
 ['anger|angry|impuls|lash out|reactiv','STOP skill','A short gap between the feeling and the response may offer another choice.','What is the earliest sign the client notices before reacting?'],
 ['unsure|ambival|two minds|part of me|torn between','Double-sided reflection','Two competing priorities may both deserve space before choosing a direction.','What does each option protect or offer?'],
 ['value|purpose|meaningless|direction|identity','Values by life area','A valued direction may help define what progress would look like personally.','Which part of life would the client most like to act differently in?'],
 ['grie[fv]|bereave|passed away|death of','Grief-focused relationship review','The meaning of a loss may be central to what the client wants to discuss.','Would they like to talk about the person or focus on present-day support?'],
 ['sleep|insomnia|waking up','Sleep diary','Patterns across several nights may help clarify the concern.','What differs between easier and harder nights?'],
 ['lonel|isolat|no friends|no support','Social connections map','The client may want to explore available or missing support.','Who feels accessible, and what kind of contact would actually help?']
];
const chosen=new Set(),caseSettings={};
function profile(){
 const c=sessionGuide.infer(get('story').value+' '+(get('context0')?.value||''),caseSettings);
 const fields=[...get('priorities').querySelectorAll('input')];
 c.fixed=true;c.now=fields[0]?.value.trim();c.focus=fields[1]?.value.trim();c.later=fields[2]?.value.trim();c.many=c.many||fields.some(x=>x.value.trim());
 const extra=[...get('caseForm').querySelectorAll('textarea,#priorities input')].map(f=>f.value).join(' ');
 c.crisis=c.crisis||sessionGuide.infer(extra).crisis;
 return c
}
let updateSymptoms;
function updateReviewHelp(){
 const p=get('reviewHelp'),c=profile();
 const key=[c.b,c.support,c.unclear,c.crisis].join('-');
 if(p.dataset.context===key)return;
 p.dataset.context=key;
 if(!p.querySelector('.symptomGuide'))updateSymptoms=symptomGuide(p,c);
 else updateSymptoms(c);
 const previous=p.querySelector(':scope > details');
 const open=previous?.open;
 previous?.remove();
 sessionGuide.review(p,c).open=!!open;
}
function addButton(parent,t){
 const b=el('button','Add to discussion',parent);b.dataset.add=t.name;
 b.onclick=()=>{chosen.add(t);refresh()};
 syncButton(b);
}
function syncButton(b){b.disabled=chosen.has(byName.get(b.dataset.add));b.textContent=b.disabled?'Added':'Add to discussion'}
function row(parent,t,selected){
 const r=el('div','',parent);r.className='pickRow';
 const body=el('div','',r);link(body,t.name,guideLink(t));el('small',t.kind+(t.special?' · Specialised training required':'')+' · '+t.summary,body);
 if(selected){el('p',t.prompt,body);el('button','Remove',r).onclick=()=>{chosen.delete(t);refresh()}}
 else addButton(r,t);
}
function refresh(){
 const box=get('chosen');box.replaceChildren();
 if(chosen.size){el('h3','In this discussion ('+chosen.size+')',box);for(const t of chosen)row(box,t,true)}
 document.querySelectorAll('[data-add]').forEach(syncButton);
 if(get('formView')?.childElementCount)sessionReview();
}
function findGuide(){
 const box=get('found'),q=get('findGuide').value.trim().toLowerCase();box.replaceChildren();if(!q)return;
 if(safetyTopics(q).length){el('p','Pause technique search and review safety directly. This field is for guide names and topics only.',box);link(box,'Safety guidance','learning.html#safety');return}
 const c=profile();
 if(c.minor||c.unclear||c.support&&c.support<6){
 el('p','Search results below are general references. Check age, communication and training needs before use.',box);
 }
 const names=new Set(paths.filter(([pattern])=>nonNegated(pattern,q)).map(x=>x[1]));
 const hits=guides.filter(t=>names.has(t.name)||[t.name,t.group,t.family,t.models,t.kind,t.summary,t.mindful?'mindfulness':''].join(' ').toLowerCase().includes(q)).sort((a,b)=>Number(b.name.toLowerCase().includes(q))-Number(a.name.toLowerCase().includes(q)));
 if(!hits.length)el('p','No match. Try a shorter topic or a technique name.',box);
 for(const t of hits)row(box,t,false);
}
function discuss(event){
 event.preventDefault();if(!reviewSafety()){get('safetyMessage').scrollIntoView({block:'start'});return}const text=get('story').value.trim(),out=get('discussion');out.replaceChildren();get('picker').hidden=false;if(!text)return;
 get('formView').replaceChildren();
 const sentences=text.split(/(?<=[.!?])\s+|\n+/).filter(Boolean);
 el('h2','Case discussion',out);el('h3','Case in the therapist’s words',out);el('blockquote',sentences.slice(0,2).join(' '),out);
 const c=profile(),reading=sessionGuide.response(text,0,c);

 if(c.unclear){if(reading.tip)el('p','Select the client’s age above to check the fit.',out);return;}
 if(!reading.tip&&(c.minor||c.b===5||c.support&&c.support<6||c.many)){
 el('p',reading.reason,out);
 el('small','See Signs and symptoms above, then open Assessment and referral.',out);return;
 }
 el('h3','Check before choosing',out);
 if(reading.tip){el('blockquote',reading.reply,out);el('p',reading.reason+' '+reading.tip,out);return}
 for(const [i,msg] of [[10,'What would they like from this conversation?'],[6,'What has changed in daily life?'],[9,'Safety is unknown. Check directly, even when no warning appears.']])if(!get('context'+i).value.trim())el('p',msg,out);
 el('p','These ideas come from words in the short discussion. Check the full story and the person’s wishes before using them.',out);
 const options=paths.map(([pattern,name,idea,question])=>{return {t:byName.get(name),idea,question,matches:sentences.filter(s=>nonNegated(pattern,s))};}).filter(x=>x.matches.length).sort((a,b)=>b.matches.length-a.matches.length).slice(0,3);
 const direct=guides.find(t=>t.name.toLowerCase()===text.toLowerCase());
 if(direct&&!options.some(x=>x.t===direct))options.unshift({t:direct,idea:direct.summary,question:'Does this fit the client’s goal?',matches:[]});
 if(!options.length){el('p','No clear topic match emerged. Add the client’s goal and a recent example, or begin with these exploratory approaches.',out);for(const name of ['Open questions','Best hopes question'])options.push({t:byName.get(name),idea:byName.get(name).summary,question:byName.get(name).prompt,matches:[]});}
 el('p','These are possibilities to discuss. A mention can refer to a past event, a ruled-out concern or another person. Check whose experience it describes and whether it fits the client’s goal.',out);
 if(options.length>1){el('h3','Compare the options',out);const list=el('ul','',out);for(const {t,question} of options){const row=el('li','',list);el('strong',t.name,row);row.append(' — '+t.summary+' To decide whether it fits, explore: '+question);}}
 for(const {t,idea,question,matches} of options){el('h3',t.name,out);addButton(out,t);if(matches.length)el('blockquote',matches[0],out);el('p',idea+' '+question,out);el('h4','How it could sound in session',out);el('p',t.prompt,out);el('p',t.special?'Specialised training required. Discuss this with a qualified supervisor before application.':t.steps[0],out);el('h4','When to pause',out);el('p',t.pause,out);link(out,'Compare with '+t.alt,'learning.html#compare-'+guides.indexOf(t));link(out,t.special?'Supervisor exercise':'Try this exercise','experiments.html#try-'+slug(t.name));el('h4','Review together',out);el('p',t.check||'Ask what the client noticed, what was useful and what they would change next time.',out);const links=el('p','',out);link(links,'Illustrated guide',guideLink(t));links.append(' · ');link(links,'Practice worksheet','worksheets.html#sheet-'+slug(t.name));}
}
const prompts=['Presenting · What brings them here and what do they want?','Predisposing · What background might matter?','Precipitating · What changed recently?','Perpetuating · What may keep the difficulty going?','Protective · What strengths and supports are available?','Duration and frequency','Intensity and impact on daily life','What has already been tried?','Readiness, preferences and cultural context','Safety, safeguarding and consultation needs','Session goal in the client’s words','What did you say or try during the session?','How did the client respond? What helped or felt difficult?','Agreed next step and follow-up','Diagnosis already made by a clinician, if known · include source and DSM-5-TR or ICD-11 code only if verified','Possible explanations to assess · what still needs checking?'];
function suggestedFlow(box,c){
 const text=c.focus||c.text;
 const r=sessionGuide.response(text,0,c),a=sessionGuide.adapt(c);
 const topic=paths.find(([pattern,name])=>nonNegated(pattern,text)&&byName.has(name)&&!byName.get(name).special);
 const t=topic&&byName.get(topic[1]);
 const adapted=c.minor||c.b===5||(c.support>0&&c.support<6);
 const waiting=r.tip||c.unclear;
 const step=(title,body,questions=[])=>{
  const item=el('div','',box);item.className='sessionRow';
  el('strong',title,item);el('p',body,item);
  for(const q of questions)el('blockquote',q,item);
 };
 const focus=c.focus?'Start with the agreed focus “'+c.focus+'”.':c.many?'Let the client pick one concern that would make today easier.':c.b===1?'Ask a safe caregiver about a recent difficult moment.':'Start with one recent example in the client’s own words.';
 step('1 · Where to start',c.unclear?'Confirm whose experience this is and select the client’s age above before choosing an activity.':r.tip?r.reason:focus+' This helps you check what matters before offering an idea.');
 const explore={
  'Sleep diary':'What tends to be different on nights when sleep comes more easily?',
  'Task prioritisation':'Which task feels hardest to start, and what gets in the way?',
  'Communication analysis':'What did you hope the other person would understand?',
  'Social connections map':'Who, if anyone, feels safe to reach out to?',
  'Grief-focused relationship review':'What would you like me to know about your loss?',
  'Mindful breathing':'What do you notice when the stress starts to build?',
  'Feet on the floor':'What usually helps you feel more settled?',
  'Assertive refusal':'What feels difficult about saying no?',
  'STOP skill':'What is the first sign that things are getting intense?'
 };
 const questions=c.b===1?[a.reply,'What changed just before that moment?']:c.young?[a.reply,'What helps even a little?']:[
  c.many&&!c.focus?'Which concern would make the biggest difference if we started there?':adapted?a.reply:explore[t?.name]||'What would you like me to understand about that moment?',
  c.b===3?'What do you wish people understood about this?':'How has that affected your usual day?'];
 step('2 · What to explore',waiting?'Go at their pace.':'Ask one at a time and leave space to answer.',c.unclear?['Whose experience are we discussing?','What would you like help with today?']:r.tip?[r.reply]:questions);
 step('3 · What to prioritise',(c.now?'Check this first — '+c.now+'. ':'Check safety and urgent needs first. ')+(c.focus?'Stay with “'+c.focus+'”. ':'Agree on one focus. ')+(c.later?'Return to “'+c.later+'” later if it can wait.':'Ask what keeps the difficulty going and what can wait.'));
 if(waiting)step('4 · What to try',c.unclear?'Reflect back what you heard and invite a correction.':r.tip);
 else if(adapted||!t||(c.many&&!c.focus))step('4 · What to try',a.name+' — '+a.activity,[c.young?'Would you like to try this or take a break?':'Would you like to try this together or keep talking?']);
 else step('4 · What to try',t.name+' — '+t.summary,['Would you like to try this together?',t.prompt]);
 step('5 · How to close',c.young?'Let the child show what helped. Agree on support with a safe adult and what to revisit next time.':'Summarise what mattered and agree on one manageable next step. '+(c.later?'Check whether to revisit “'+c.later+'” next time.':'Agree what to revisit next time.'));
}
function reviewSafety(){
 const box=get('safetyMessage'),c=profile(),blocked=c.crisis;
 get('priorities').hidden=!c.many;get('picker').hidden=blocked;box.hidden=!blocked;
 const panel=get('flowPanel'),steps=get('flowSteps');
 panel.hidden=blocked;
 steps.replaceChildren();
 if(!blocked){
  if(c.text.trim()||c.many)suggestedFlow(steps,c);
  else el('p','Describe a situation above to see five suggested steps. Check safety directly even if no alert appears.',steps);
 }
 const key=blocked?'pause'+c.b:'clear';
 if(box.dataset.state!==key){box.dataset.state=key;box.replaceChildren();if(blocked)sessionGuide.crisis(box,c)}
 if(blocked)get('discussion').replaceChildren();
 return !blocked;
}
if(get('caseForm')){
 get('showSymptoms').onclick=()=>{
  const target=get('reviewHelp');
  target.scrollIntoView({block:'start'});
  target.querySelector('input[type=search]').focus({preventScroll:true});
 };
 prompts.forEach((p,i)=>{const l=el('label',p,get('contextFields'));const input=el('textarea','',l);input.rows=2;input.id='context'+i});
 sessionGuide.sorter(get('priorities'),{fixed:true});
 sessionGuide.controls(get('sessionControls'),caseSettings,()=>{get('caseForm').oninput();findGuide();if(caseSettings.mode===2)get('safetyMessage').scrollIntoView({block:'start'})});
 updateReviewHelp();
 get('previewForm').onclick=()=>{get('discussion').replaceChildren();sessionReview()};
 get('quickReview').onclick=()=>{get('formulation').open=true;get('previewForm').click();get(get('safetyMessage').hidden?'formView':'safetyMessage').scrollIntoView({block:'start'})};
 get('caseForm').oninput=e=>{get('discussion').replaceChildren();get('formView').replaceChildren();reviewSafety();updateReviewHelp()};

 reviewSafety();get('caseForm').onsubmit=discuss;get('findGuide').oninput=findGuide;
 get('caseForm').onreset=()=>{delete get('reviewHelp').dataset.context;get('reviewHelp').replaceChildren();get('flowPanel').open=false;get('priorities').querySelector('.focusResult').replaceChildren();Object.assign(caseSettings,{age:0,support:0,mode:0});delete get('safetyMessage').dataset.state;setTimeout(()=>{reviewSafety();updateReviewHelp();findGuide()},0);get('discussion').replaceChildren();get('picker').hidden=false;get('safetyMessage').hidden=true;get('formView').replaceChildren();get('findGuide').value='';findGuide();chosen.clear();refresh()};
}
if(get('flowPanel')&&location.hash==='#flowPanel'){get('flowPanel').open=true;get('flowPanel').scrollIntoView()}
if(get('formulation')&&location.hash==='#formulation')get('formulation').open=true;
