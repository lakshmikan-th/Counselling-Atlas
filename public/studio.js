(()=>{
const all=window.techniques,mode=document.querySelector('#studio').dataset.mode,stage=document.querySelector('#stage'),quiz=mode==='quiz';
const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function el(parent,tag,text,cls){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;parent.append(n);return n}
function button(parent,label,fn,cls){const b=el(parent,'button',label,cls);b.onclick=fn;return b}
function resources(box,t){
 const activity=window.sessionActivities.find(a=>a.suggestions.some(s=>s.technique===t.name));
 const links=el(box,'div','','links');
 if(activity)el(links,'a',activity.training?'Counsellor rehearsal':'Session activity').href='./#activity-'+slug(activity.title);
 if(quiz)el(links,'a',t.special?'Supervisor exercise':'Try the exercise').href='experiments.html#try-'+slug(t.name);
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
function techniqueChoice(parent,name,onPick){
 const b=button(parent,'',onPick);
 b.dataset.name=name;
 el(b,'strong',name);
 el(b,'small',quiz&&difficulty===1?window.atlasStories[name][3]:window.simpleGoals[name],'choiceHint');
 return b;
}
const levels=quiz?['1 · Spot the technique','2 · Match the goal','3 · Explain your choice','4 · Spot the mistake']:['Try it step by step','Say it a different way','When someone hesitates','Compare two ideas','Show you understand'];
const level=el(stage,'select');level.setAttribute('aria-label',quiz?'Quiz level':'Exercise format');levels.forEach((x,i)=>{const o=el(level,'option',x);o.value=String(i)});
let difficulty=0;try{difficulty=Number(sessionStorage.getItem('level-'+mode))||0}catch{}
level.value=String(difficulty);
level.onchange=()=>{try{sessionStorage.setItem('level-'+mode,level.value)}catch{}difficulty=Number(level.value);key='atlas-round-v4-'+mode+difficulty+(difficulty===3?'-pitfall':'');state=readState();draw()};
if(!quiz)level.remove();
const notes=new Map();
let key=quiz?'atlas-round-v4-'+mode+difficulty+(difficulty===3?'-pitfall':''):'atlas-case-round-v1';
let state,cleanup;
function start(last){const deck=mix(all.map(t=>t.name));if(deck[0]===last)deck.push(deck.shift());return {deck,i:0,score:0,answered:0,answers:{}}}
function readState(){try{const x=JSON.parse(sessionStorage.getItem(key));if(x&&x.deck.length===all.length&&all.every(t=>x.deck.includes(t.name)))return x}catch{}return start()}
state=readState();
if(!state||state.deck.length!==all.length||!all.every(t=>state.deck.includes(t.name)))state=start();
function save(){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
if(!quiz){
 const picker=el(stage,'select');picker.setAttribute('aria-label','Choose an exercise');
 for(const t of [...all].sort((a,b)=>a.name.localeCompare(b.name))){
  const opt=el(picker,'option',t.name+(t.special?' · Supervision':''));opt.value=t.name;
 }
 function jump(name){
  const i=state.deck.indexOf(name);if(i<0)return;
  state.i=i;draw();
 }
 picker.onchange=()=>jump(picker.value);
 const requested=all.find(x=>location.hash==='#try-'+slug(x.name));
 if(requested){state.i=state.deck.indexOf(requested.name);history.replaceState(null,'',location.pathname+location.search)}
 picker.id='exercisePicker';
}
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
function tLabel(){return all.find(t=>t.name===state.deck[state.i]).special?'Supervised discussion':'Hands-on practice'}
function totals(){score.textContent=quiz?state.score+' correct · '+state.answered+' answered':tLabel();save()}
function draw(){
 cleanup?.();cleanup=null;panel.replaceChildren();const t=all.find(t=>t.name===state.deck[state.i]);
 if(!quiz)document.getElementById('exercisePicker').value=t.name;
 count.textContent=(quiz?'Technique ':'Exercise ')+(state.i+1)+' of '+all.length;progress.value=state.i+1;prev.disabled=!state.i;next.textContent=state.i===all.length-1?'Start new round ↻':quiz?'Next scenario →':'Next exercise →';totals();
 if(quiz){
 const [scene,quote,,action]=window.atlasStories[t.name];
 if(difficulty===2){el(panel,'div','What happened','tag');el(panel,'p',scene,'lead')}
 if(difficulty===3){
 el(panel,'div','Technique in use','tag');
 el(panel,'p',t.name+' · '+window.simpleGoals[t.name],'plainAction');
 const challenge=[null,t.mistake,t.special?'Asking a qualified supervisor whether this fits the case.':'Checking the person’s comfort before continuing.',t.pause];
 el(panel,'h2','Which action could cause a problem?','plainAsk');const opts=el(panel,'div','','options');
 const old=state.answers[t.name],choices=old?.choices||mix(challenge.slice(1,3));
 function finish(v){if(!state.answers[t.name]){state.answers[t.name]={name:v,choices};state.answered++;if(v===challenge[1])state.score++;totals()}
 for(const b of opts.children){b.disabled=true;b.className=b.textContent===challenge[1]?'correct':b.textContent===v?'miss':''}
 el(panel,'strong',v===challenge[1]?'You spotted the mistake.':'Watch for this mistake · '+t.mistake);el(panel,'p',challenge[3],'response');resources(panel,t)}
 choices.forEach(x=>button(opts,x,()=>finish(x)));if(old)finish(old.name);return
 }
 if(difficulty===2)el(panel,'blockquote','“'+quote+'”');
 el(panel,'div',difficulty===1?'The goal':'What they did','tag');
 el(panel,'p',difficulty===1?window.simpleGoals[t.name]+'.':difficulty===0?scene+' '+action:action,'plainAction');
 el(panel,'h2',difficulty===1?'Which technique helps with this goal?':'Which technique did they use?','plainAsk');
 if(difficulty===2){
  const reason=el(panel,'label','What clue helped you decide?');
  const field=el(reason,'textarea');field.rows=2;field.placeholder='Write one detail, then pick an answer.';
  field.value=drafts.get(t.name)||'';field.oninput=()=>drafts.set(t.name,field.value);
 }
 const options=el(panel,'div','','options'),response=el(panel,'div','','response');response.setAttribute('aria-live','polite');
 const others=mix(all.filter(x=>x!==t&&x.family===t.family)).sort((a,b)=>Number(b.models.some(m=>t.models.includes(m)))-Number(a.models.some(m=>t.models.includes(m))));

 const choices=state.answers[t.name]?.choices||mix([t.name,others[0].name,others[1].name]);
 function answer(name){
 if(!state.answers[t.name]){state.answers[t.name]={name,choices};state.answered++;if(name===t.name)state.score++;totals()}
 for(const b of options.children){b.disabled=true;if(b.dataset.name===t.name)b.className='correct';else if(b.dataset.name===name)b.className='miss'}
 el(response,'h3',(name===t.name?'Correct · ':'The example shows · ')+t.name);el(response,'p',difficulty===1?action:window.simpleGoals[t.name]+'.');
 for(const v of choices.filter(x=>x!==t.name)){const other=all.find(x=>x.name===v);if(other)el(response,'p',other.name+' · '+window.simpleGoals[other.name])}
 el(response,'small','Other approaches may also help in a real session. '+t.pause);
 resources(panel,t);
 }
 choices.forEach(name=>techniqueChoice(options,name,()=>answer(name)));if(state.answers[t.name])answer(state.answers[t.name].name);
 }else{
 caseExercise(panel,t);
 }
}
function caseExercise(box,t){
 const id=t.name;
 if(!notes.has(id))notes.set(id,{stage:0});
 const note=notes.get(id);
 const say=(text,cls)=>el(box,'p',text,cls);
 el(box,'div',t.special?'Supervision only · Fictional example':'Fictional example','tag');
 say(t.scene,'caseStory');
 el(box,'blockquote','“'+t.reply+'”','caseQuote');
 el(box,'h2',id,'caseQuestion');
 say(window.simpleGoals[id]+'.');
 if(t.special)say('Discuss the example with a trained supervisor. Do not perform the procedure. '+t.pause,'alertTag');
 else say('Use a made-up example. Skip anything uncomfortable. Your writing clears on reload.','muted');
 const area=el(box,'div');
 function render(focus=false){
  cleanup?.();cleanup=null;area.replaceChildren();
  const steps=[t.special?'Discuss the case':'Try it',t.special?'Check the limits':'Try a change','Look back'];
  const heading=el(area,'h3',(note.stage+1)+' of 3 · '+steps[note.stage],'caseQuestion');
  heading.tabIndex=-1;
  const task=[t.exercise,t.practice,t.special?'What question still needs a supervisor’s input?':'What changed, if anything? What would you keep or adjust?'][note.stage];
  if(note.stage===2){
   const before=el(area,'div','','comparison28');
   for(let i=0;i<2;i++){
    const card=el(before,'div');el(card,'strong',steps[i]);el(card,'p',note[i]?.trim()||'No note added.');
   }
   el(area,'strong',t.special?'Check with a supervisor':'One example');
   el(area,'p',t.special?t.mistake:t.example);
  }
  const label=el(area,'label',task,'caseQuestion');
  const field=el(label,'textarea');field.rows=3;field.placeholder='Optional notes · fictional details only';field.value=note[note.stage]||'';
  field.oninput=()=>note[note.stage]=field.value;
  const row=el(area,'div','','caseRow');
  if(note.stage)button(row,'← Back',()=>{note.stage--;render(true)});
  if(note.stage<2)button(row,note.stage?'Compare my notes':'Continue →',()=>{note.stage++;render(true)},'primary');
  button(row,'Clear this exercise',()=>{notes.delete(id);draw();panel.focus()});
  if(note.stage===2){
   if(!t.special){el(area,'strong','What to watch for');el(area,'p',t.mistake)}
   const a=window.specialExperiments.find(x=>x.guide===id);
   if(a&&!t.special){
    const d=el(area,'details');el(d,'summary','Optional challenge · '+a.name);el(d,'p',a.situation);
    cleanup=window.runSpecial(a,el(d,'div','','options'),el(d,'div','','response'));
   }
   resources(area,t);
  }
  if(focus){heading.focus({preventScroll:true});heading.scrollIntoView({block:'nearest'})}
 }
 render();
}
draw();
})();
