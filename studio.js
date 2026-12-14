(()=>{
const all=window.techniques,mode=document.querySelector('#studio').dataset.mode,stage=document.querySelector('#stage'),quiz=mode==='quiz';
const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function el(parent,tag,text,cls){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;parent.append(n);return n}
function button(parent,label,fn,cls){const b=el(parent,'button',label,cls);b.onclick=fn;return b}
function resources(box,t){
 const activity=window.sessionActivities.find(a=>a.suggestions.some(s=>s.technique===t.name));
 const details=el(box,'details');el(details,'summary',activity?'Suggested activity · '+activity.title:'Suggested activity · Rehearse '+t.name.toLowerCase());
 if(t.special)el(details,'strong','Training only · '+t.pause);if(activity){
 el(details,'p',activity.prompt);const list=el(details,'ol');activity.steps.forEach(x=>el(list,'li',x));el(details,'p',activity.debrief[0]);
 el(details,'a','Open full activity').href='./#activity-'+slug(activity.title);
 }else{
 el(details,'p','Use a fictional example. Take turns as counsellor and client.');
 el(details,'blockquote',t.example||t.summary);
 const list=el(details,'ol');['Ask permission to explore this goal together. '+t.summary,'Try this prompt in your own words. “'+t.prompt+'”','Switch roles. Ask which wording felt comfortable and what they would change.'].forEach(x=>el(list,'li',x));
 }
 const links=el(box,'div','','links');
 el(links,'a','Technique guide ↗').href='./#t-'+slug(t.name);
 el(links,'a','Fillable worksheet ↗').href='worksheets.html#sheet-'+slug(t.name);
}
if(mode==='mindfulness'){
 const set=all.filter(t=>t.mindful);
 el(stage,'p','Browse '+set.length+' practices across the Atlas, including related skills that use mindful attention. Offer a choice of focus and pause if a practice feels uncomfortable.','muted');
 const filters=el(stage,'div','','bar'),grid=el(stage,'div','','grid');
 const groups={'All practices':set,'Attention & movement':set.filter(t=>/breath|walking|movement|body scan|sounds|listening|savouring|anchor/i.test(t.name)),'Thoughts & feelings':set.filter(t=>/leaves|noting|thought|observer|wise mind|making room|urge|mountain/i.test(t.name)),'Compassion':set.filter(t=>/kindness|compassion|soften/i.test(t.name))};
 function show(k){grid.replaceChildren();for(const b of filters.children)b.setAttribute('aria-pressed',b.textContent===k);
 for(const t of groups[k]){const card=el(grid,'article');el(card,'span',t.family+' · '+t.kind,'tag');el(card,'h2',t.name);el(card,'p',t.summary);resources(card,t)}}
 for(const k in groups)button(filters,k,()=>show(k));show('All practices');return;
}
function mix(items){let a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const levels=quiz?['Beginner · Identify the technique','Intermediate · Match the goal','Advanced · Explain the choice','Clinical reasoning · Respond to a change']:['Try it step by step','Say it a different way','When someone hesitates','Compare two ideas','Show you understand'];
const level=el(stage,'select');level.setAttribute('aria-label',quiz?'Quiz level':'Exercise format');levels.forEach((x,i)=>{const o=el(level,'option',x);o.value=String(i)});
let difficulty=0;try{difficulty=Number(sessionStorage.getItem('level-'+mode))||0}catch{}
level.value=String(difficulty);
level.onchange=()=>{try{sessionStorage.setItem('level-'+mode,level.value)}catch{}difficulty=Number(level.value);key='atlas-round-v4-'+mode+difficulty;state=readState();draw()};
if(!quiz)level.remove();
const notes=new Map();
let key=quiz?'atlas-round-v4-'+mode+difficulty:'atlas-case-round-v1';
let state,cleanup;
function start(last){const deck=mix(all.map(t=>t.name));if(!quiz&&!last)deck.unshift(...deck.splice(deck.indexOf('Positive data log'),1));if(deck[0]===last)deck.push(deck.shift());return {deck,i:0,score:0,answered:0,answers:{}}}
function readState(){try{const x=JSON.parse(sessionStorage.getItem(key));if(x&&x.deck.length===all.length&&all.every(t=>x.deck.includes(t.name)))return x}catch{}return start()}
state=readState();
if(!state||state.deck.length!==all.length||!all.every(t=>state.deck.includes(t.name)))state=start();
function save(){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
const bar=el(stage,'div','','bar'),count=el(bar,'strong'),score=el(bar,'span','','muted'),progress=el(stage,'progress');progress.max=all.length;progress.setAttribute('aria-label','Techniques visited');
const panel=el(stage,'article');panel.tabIndex=-1;
const actions=el(stage,'div','','actions');
const prev=button(actions,'← Previous',()=>move(-1));
const label=el(actions,'label','','switch'),scroll=el(label,'input');scroll.type='checkbox';scroll.checked=true;label.append('Scroll here to shuffle ↕');
const next=button(actions,'Next →',()=>move(1),'primary');
el(stage,'p','Each technique appears once per round. Scroll over the shuffle control or use the arrows. Only progress and quiz choices stay in this tab.','muted');
let last=0;
label.onwheel=e=>{if(!scroll.checked||e.ctrlKey||Math.abs(e.deltaY)<2)return;e.preventDefault();const now=Date.now();if(now-last>350)move(1);last=now};
const drafts=new Map();
function move(d){
 if(d<0&&state.i===0)return;
 if(state.i+d===all.length){notes.clear();drafts.clear();state=start(state.deck[state.i])}else state.i+=d;
 draw();panel.focus({preventScroll:true});stage.scrollIntoView({block:'start'});
}
function totals(){score.textContent=quiz?state.score+' correct · '+state.answered+' answered':'Fictional practice case';save()}
function draw(){
 cleanup?.();cleanup=null;panel.replaceChildren();const t=all.find(t=>t.name===state.deck[state.i]);
 count.textContent=(quiz?'Technique ':'Case ')+(state.i+1)+' of '+all.length;progress.value=state.i+1;prev.disabled=!state.i;next.textContent=state.i===all.length-1?'Start new round ↻':quiz?'Next scenario →':'Next case →';totals();
 if(quiz){
 const custom=difficulty===0&&window.specialQuestions.find(q=>q[1][q[2]]===t.name);
 el(panel,'div',['Which technique do you recognise?','Which technique fits this goal?','Which technique fits this conversation?','What would you do next?'][difficulty],'mainAsk');
 if(difficulty===3){
 el(panel,'p',t.name+' · '+t.summary);
 const challenge=t.special?['A trainee wants to try this independently after reading the guide.','Pause and discuss competence, supervision and suitability.','Practise it with the next client.','A written guide cannot establish competence. '+t.pause]:[
 ['The client says “'+t.reply+'”',t.repair,'Let’s finish the task before we discuss that.','Check the fit and offer choice. '+t.ready],
 ['The client asks to stop midway.','Stop and ask what would be helpful now.','Finish the remaining steps more quickly.','Consent can change. '+t.pause],
 ['The client says the first attempt did not help.','Explore what happened and revisit the goal together.','Repeat it unchanged until the client succeeds.','Investigate the mismatch before choosing a different direction. '+t.follow],
 ['The client says the wording does not fit their family situation.','Invite their words and explore who they want involved.','Assume family involvement will help.','Let the person define the importance of family and privacy.']
 ][all.indexOf(t)%4];
 el(panel,'p',challenge[0],'lead');const opts=el(panel,'div','','options');
 const old=state.answers[t.name],choices=old?.choices||mix(challenge.slice(1,3));
 function finish(v){if(!state.answers[t.name]){state.answers[t.name]={name:v,choices};state.answered++;if(v===challenge[1])state.score++;totals()}
 for(const b of opts.children){b.disabled=true;b.className=b.textContent===challenge[1]?'correct':b.textContent===v?'miss':''}
 el(panel,'p',challenge[3],'response');resources(panel,t)}
 choices.forEach(x=>button(opts,x,()=>finish(x)));if(old)finish(old.name);return
 }
 el(panel,'p',difficulty===1?t.summary:custom?custom[0]:t.example||t.summary,'lead');
 if(!custom&&difficulty!==1)el(panel,'blockquote','Counsellor asks, “'+t.prompt+'”');
 const options=el(panel,'div','','options'),response=el(panel,'div','','response');response.setAttribute('aria-live','polite');
 const others=mix(all.filter(x=>x!==t&&x.family===t.family)).sort((a,b)=>Number(b.models.some(m=>t.models.includes(m)))-Number(a.models.some(m=>t.models.includes(m))));
 if(difficulty===2){const reason=el(panel,'label','Which detail supports your choice? What would rule out another option?');el(reason,'textarea').rows=2}
 const choices=state.answers[t.name]?.choices||mix(custom?custom[1]:[t.name,others[0].name,others[1].name]);
 function answer(name){
 if(!state.answers[t.name]){state.answers[t.name]={name,choices};state.answered++;if(name===t.name)state.score++;totals()}
 for(const b of options.children){b.disabled=true;if(b.textContent===t.name)b.className='correct';else if(b.textContent===name)b.className='miss'}
 el(response,'h3',(name===t.name?'Correct · ':'Guide illustrated · ')+t.name);el(response,'p',custom?custom[3]:t.summary);
 for(const v of choices.filter(x=>x!==t.name)){const other=all.find(x=>x.name===v);if(other)el(response,'p',other.name+' · '+other.summary)}
 el(response,'small','This answer identifies the intended guide. Other responses may fit a real session. '+t.pause);
 resources(panel,t);
 }
 choices.forEach(name=>button(options,name,()=>answer(name)));if(state.answers[t.name])answer(state.answers[t.name].name);
 }else{
 caseExercise(panel,t);
 }
}
function caseExercise(box,t){
 const [story,quote,pattern]=window.atlasStories[t.name];
 const arun=t.name==='Positive data log';
 if(!notes.has(t.name)){
  const others=arun?['Activity scheduling','Cognitive defusion','Problem solving']:
   [t.alt,...mix(all.filter(x=>x.family===t.family&&x.name!==t.alt&&x!==t)).slice(0,2).map(x=>x.name)];
  notes.set(t.name,{choices:mix([t.name,...others])});
 }
 const data=notes.get(t.name);
 el(box,'div','The case','tag');
 el(box,'p',story,'caseStory');
 el(box,'div','In the client’s words','tag');
 el(box,'blockquote','“'+quote+'”','caseQuote');
 function field(key,title,tip){
  const label=el(box,'label',title,'caseQuestion');label.htmlFor='practice-'+key;
  const area=el(box,'textarea');area.id=label.htmlFor;area.rows=2;area.placeholder=tip;
  area.value=data[key]||'';
  area.oninput=()=>{data[key]=area.value;update()};
  return area;
 }
 const observation=field('notice','What do you notice?','What stands out, and what would you want to check?');
 const reply=field('reply','What would you say to the client?','Write your first response in your own words.');
 const row=el(box,'div','','caseRow');
 const proceed=button(row,'Choose a technique →',()=>{data.open=true;update();question.focus()},'primary');
 button(row,'Clear my answers',()=>{notes.delete(t.name);drafts.delete(t.name);draw();panel.focus()});
 const tip=el(box,'p','Write both answers to see the choices. Use fictional details only. Your writing clears on reload.','muted');
 const picker=el(box,'section');
 const question=el(picker,'h2','Which technique would you consider first?','caseQuestion');question.tabIndex=-1;
 const choices=el(picker,'div','','options');
 for(const name of data.choices)button(choices,name,()=>{data.choice=name;update()});
 const reveal=button(picker,'Reveal suggested answer',()=>{data.shown=true;update();suggestion();answer.focus()},'primary');
 const answer=el(box,'section','','caseAnswer');answer.tabIndex=-1;
 function update(){
  proceed.disabled=!observation.value.trim()||!reply.value.trim();
  proceed.hidden=tip.hidden=!!data.open;picker.hidden=!data.open;
  for(const b of choices.children){b.setAttribute('aria-pressed',b.textContent===data.choice);b.disabled=!!data.shown}
  reveal.disabled=!data.choice;reveal.hidden=!!data.shown;
 }
 function suggestion(){
  const heading=a=>el(answer,'h3',a),para=a=>el(answer,'p',a);
  el(answer,'h2','Suggested answer','caseQuestion');
  para('Compare this example with your own reasoning. Several approaches may fit.');
  heading('What might be happening');para(pattern);
  heading('One possible reply');
  const response=arun?'You noticed they were alone and made room for them. What was that moment like for you?':
   t.special?'Thank you for telling me. What would help you feel supported right now?':t.prompt;
  el(answer,'blockquote','“'+response+'”','caseQuote');
  heading('Why consider '+t.name+'?');
  para(arun?'Arun remembers what he did but quickly dismisses it. Recording the action in his own words could help him decide whether it says something about him, without pressuring him to accept praise.':t.summary);
  if(t.special)para('Specialist training required. Review this case with a supervisor before considering this approach.');
  else{
   heading('How to introduce it');
   para(arun?'“Would you be open to writing down just what happened? What would you have called that action if someone else had done it?”':t.ready+' “Would you like to try something together?” '+window.simpleGoals[t.name]+'.');
   const list=el(answer,'ol');t.steps.forEach(step=>el(list,'li',step));
  }
  heading('When to pause');para(t.pause);
  heading('A common mistake');para(t.mistake);
  const alt=all.find(x=>x.name===(data.choice===t.name?t.alt:data.choice));
  heading((data.choice===t.name?'Another option · ':'Your choice · ')+alt.name);para(alt.summary);
  if(alt.special)para('This approach requires specialist training.');
  resources(answer,t);
  const drill=el(answer,'details');el(drill,'summary','Practise this technique');
  const select=level.cloneNode(true);select.value=String(difficulty);drill.append(select);
  const content=el(drill,'div');
  select.onchange=()=>{cleanup?.();cleanup=null;content.replaceChildren();difficulty=Number(select.value);oldDrill(content,t,difficulty)};
  drill.ontoggle=()=>{if(drill.open&&!content.children.length)select.onchange()};
 }
 update();if(data.shown)suggestion();
}
function oldDrill(panel,t,difficulty){
 const a=window.specialExperiments.find(a=>a.guide===t.name);
 el(panel,'div',t.name,'tag');el(panel,'h2',window.simpleGoals[t.name]);
 if(t.special)el(panel,'p','This needs special training. Discuss a made-up case with a supervisor. '+t.pause,'alertTag');
 if(difficulty||t.special){
 const [task,sample]=t.special?['A colleague has only read about this. What would you want them to check with a supervisor before trying it?',t.pause+' Ask a supervisor what further training, assessment and consent are needed.']:[
 [],['A counsellor says “You need to finish this whether you like it or not.” How could you give them a choice instead?','Would you prefer to try this, change it or pause? '+t.ready],
 ['The client replies “'+t.reply+'” How would you respond?',t.repair],
 ['When might you choose this instead of “'+window.simpleGoals[t.alt]+'”?','The first idea is to '+window.simpleGoals[t.name].toLowerCase()+'. The other is to '+window.simpleGoals[t.alt].toLowerCase()+'. Ask which feels more useful today.'],
 ['The client says “I feel like a failure because this didn’t work.” How could you show you hear their disappointment without calling them a failure?','It sounds disappointing to have put in that effort. What was the hardest part? '+t.follow]
 ][difficulty];el(panel,'p',t.example||t.summary);el(panel,'p',task,'mainAsk');const lab=el(panel,'label','What would you say?');el(lab,'textarea').rows=3;
 const show=button(panel,'Show an example',()=>{show.hidden=true;el(panel,'p',sample,'response');});return;
 }
 if(a){el(panel,'strong',a.name);el(panel,'p',a.situation,'mainAsk');cleanup=window.runSpecial(a,el(panel,'div','','options'),el(panel,'div','','response'))}
 else{
 if(t.example)el(panel,'p',t.example,'lead');el(panel,'p','Imagine you’re talking to someone about this. How would you explain it in your own words?','mainAsk');
 const task=el(panel,'details');task.open=true;
 el(task,'summary','What comes next?');
 el(task,'p','Start here. '+t.steps[0]);
 el(task,'strong','Choose what the guide suggests next.');
 const picks=el(task,'div','','options'),note=el(task,'div','','response');note.setAttribute('aria-live','polite');
 const alternatives=[1,2];if(t.steps.length>3)alternatives.push(t.steps.length-1);
 for(const i of mix(alternatives)){
 const pick=button(picks,t.steps[i],()=>{
 for(const b of picks.children)b.disabled=true;
 pick.className=i===1?'correct':'miss';el(note,'p',i===1?'Yes, that’s the next step.':'That comes later. The next step is '+t.steps[1]);
 el(note,'p','How would you ask if they want to try it?');
 });
 }
 const lab=el(panel,'label','What would you say next?'),field=el(lab,'textarea');field.rows=2;field.placeholder='Try one sentence. Leave out names…';field.value=drafts.get(t.name)||'';field.oninput=()=>drafts.set(t.name,field.value);
 const reveal=button(panel,'Show an example',()=>{reveal.hidden=true;const r=el(feedback,'div','','response');el(r,'p','“'+t.prompt+'”');el(r,'strong','Check your words');el(r,'p',t.check||'Could they say no or tell you if you got it wrong?');el(r,'p','Try a second version in the client’s own words. What changes?')});
 const feedback=el(panel,'div');feedback.setAttribute('aria-live','polite');
 }
 ;
}
draw();
})();
