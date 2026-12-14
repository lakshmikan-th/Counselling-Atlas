'use strict';
const families=['Grounding','Cognitive','Behavioural','Emotional','Relational','Values','Mindfulness'];
const goals=['Return to the present','Explore a thought','Take a small step','Work with feelings','Build connection','Find direction','Practise mindful awareness'];
const palette=['#77dbc4','#8cc5ef','#c5a5f1','#efa6c2','#ebb480','#c4da87','#ffca66'];
const darkInk=['#006957','#205d8c','#69418f','#903864','#90521b','#496710','#865500'];
const $=id=>document.getElementById(id);
const data=window.techniques;
const films=window.atlasVideos||[];
const videos=new Map(films.map(v=>[v.name,v]));
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const points=(a,r)=>[Math.cos(a*Math.PI/180)*r,Math.sin(a*Math.PI/180)*r];
const pos=(a,r)=>points(a,r).join(' ');
let scope='',filter='All',current=null,step=0,showAllFilms=false,previousFocus=null;
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem('atlas-saved')||'[]'));document.documentElement.classList.toggle('light',localStorage.getItem('atlas-theme')==='light')}catch{}
const colours=()=>document.documentElement.classList.contains('light')?darkInk:palette;
const baseGroups=['Sensory orientation','Sensory orientation','Sensory orientation','Sensory orientation','Body awareness','Body awareness','Exploring thoughts','Exploring thoughts','Exploring thoughts','Exploring thoughts','Managing worry','Stepping back','Planning activity','Planning activity','Planning activity','Planning activity','Finding solutions','Testing predictions','Naming feelings','Accepting feelings','Accepting feelings','Self-compassion','Coping with distress','Self-compassion','Listening skills','Listening skills','Listening skills','Listening skills','Listening skills','Assertive communication','Clarifying values','Clarifying values','Clarifying values','Motivation','Living your values','Clarifying values'];
data.slice(0,36).forEach((t,i)=>t.group??=baseGroups[i]);
const followups=['Which sense was easiest to access? Would you use that one again?','Compare the pressure before and after easing your feet.','Can you describe two features of the object from memory?','Name where you are and the next thing you want to do.','What rhythm felt comfortable? Would you change anything?','Which muscle group gave you the clearest contrast?','Reread the new thought. How believable is it to you?','Which observation changed your view, if any?','Which part of the friend’s response feels fair to apply to yourself?','Can you spot the same thinking style in a second example?','When you reviewed the list, which worry needed action?','What could you do next with the thought still present?','Which activity and mood tended to occur together?','What happened when the scheduled time arrived?','Which step felt achievable and which needs dividing?','After five minutes, did you decide to stop or continue?','When will you check whether the chosen solution helped?','Compare what you predicted with what you directly observed.','Does the word you chose fit the feeling any better?','What did you notice while allowing the feeling to be there?','How did the urge change over the period you watched it?','Which sentence would you actually want to hear again?','Which part of the plan could you try at the first warning sign?','Which words felt supportive in your own voice?','What did the open question invite the speaker to add?','Invite the speaker to correct your reflection. What did you miss?','Did the speaker recognise both sides of the reflection?','Does the strength you named fit the speaker’s experience?','What would the speaker change or add to your summary?','Can you say the boundary aloud in words you would actually use?','Which value stayed near the top after you compared the cards?','Which area deserves one small action this week?','What quality made that moment meaningful to you?','Which reason did the person give for their own rating?','When will you revisit what helped or got in the way?','What does this emotion tell you about something that matters?'];
const groups=[];
families.forEach(f=>{
 const byName=new Map();
 data.forEach((t,i)=>{if(t.family===f){const name=t.group||f;if(!byName.has(name))byName.set(name,[]);byName.get(name).push(i)}});
 byName.forEach((indices,name)=>groups.push({family:f,name,indices}));
});
function drawWheel(){
 const list=scope?[scope]:families;
 const visible=groups.filter(g=>list.includes(g.family));
 const count=visible.reduce((n,g)=>n+g.indices.length,0);
 const gap=scope?0:4, unit=(360-gap*list.length)/(count+visible.length*.65);
 let cursor=-90,svg='',nodes='';
 for(const family of list){
  const fi=families.indexOf(family),col=colours()[fi],familyGroups=visible.filter(g=>g.family===family);
  const start=cursor+gap/2,weight=familyGroups.reduce((n,g)=>n+g.indices.length+.65,0),end=start+weight*unit,mid=(start+end)/2;
  const familyID='family-'+slug(family);
  const lower=Math.sin(mid*Math.PI/180)>0;
  svg+='<defs><path id="p-'+fi+'" d="M '+pos(lower?end-.3:start+.3,477)+' A 477 477 0 '+(end-start>180?1:0)+' '+(lower?0:1)+' '+pos(lower?start+.3:end-.3,477)+'"/></defs>';
  if(!scope)svg+='<g class="branch" tabindex="0" role="button" data-route="'+familyID+'" data-f="'+fi+'" aria-label="'+family+' family"><path d="M '+pos(start,471)+' A 471 471 0 0 1 '+pos(end,471)+'" fill="none" stroke="transparent" stroke-width="47"/><path d="M '+pos(start,452)+' A 452 452 0 0 1 '+pos(end,452)+'" fill="none" stroke="'+col+'" opacity=".55"/><text fill="'+col+'" font-weight="650" font-size="22" text-anchor="middle"><textPath href="#p-'+fi+'" startOffset="50%">'+family+'</textPath></text></g>';
  let a=start;
  for(const group of familyGroups){
   const gi=groups.indexOf(group),gmid=a+unit*group.indices.length/2;
   const edge=a+unit*(group.indices.length+.65),large=edge-a>180?1:0;
   const segment='M '+pos(a,57)+' L '+pos(a,191)+' A 191 191 0 '+large+' 1 '+pos(edge-.01,191)+' L '+pos(edge-.01,57)+' A 57 57 0 '+large+' 0 '+pos(a,57)+' Z';
   const attrs=' data-f="'+fi+'" data-g="'+gi+'"';
   svg+='<path class="strand"'+attrs+' d="M '+pos(scope?gmid:mid,58)+' Q '+pos(gmid,100)+' '+pos(gmid,154)+'" fill="none" stroke="'+col+'" opacity=".66"/>';
   nodes+='<g class="branch" role="button" tabindex="0" data-route="group-'+gi+'"'+attrs+' aria-label="'+esc(group.name)+'"><title>'+esc(group.name)+'</title><path class="inner-sector" d="'+segment+'" fill="'+col+'" fill-opacity="0"/><circle transform="translate('+pos(gmid,154)+')" r="8" fill="transparent"/><circle transform="translate('+pos(gmid,154)+')" r="3.1" fill="'+col+'"/></g>';
   group.indices.forEach((index,j)=>{
    const angle=a+(j+.5)*unit,left=Math.cos(angle*Math.PI/180)<0,t=data[index],font=scope?Math.min(13,310/t.name.length):Math.min(8.4,unit*4.2,312/t.name.length);
    svg+='<g class="branch leaf" data-angle="'+angle+'" data-root="'+gmid+'" role="button" tabindex="0" data-route="t-'+slug(t.name)+'"'+attrs+' aria-label="'+esc(t.name)+'"><title>'+esc(t.name)+'</title><path pointer-events="none" d="M '+pos(gmid,154)+' C '+pos(gmid,205)+' '+pos(angle,207)+' '+pos(angle,241)+'" stroke="'+col+'" opacity=".68" fill="none"/><circle transform="translate('+pos(angle,241)+')" r="2.6" fill="'+col+'"/><g transform="translate('+pos(angle,248)+') rotate('+(left?angle+180:angle)+')"><rect x="'+(left?-196:0)+'" y="'+(-Math.min(12,unit*2)/2)+'" width="196" height="'+Math.min(12,unit*2)+'" fill="transparent"/><text text-anchor="'+(left?'end':'start')+'" dominant-baseline="middle" fill="'+col+'" font-size="'+font+'" font-family="ui-monospace,monospace">'+esc(t.name)+'</text></g></g>';
   });
   a+=(group.indices.length+.65)*unit;
  }
  cursor=end+gap/2;
 }
 svg+=nodes+'<g id="lensLabel" pointer-events="none" aria-hidden="true"></g>';
 svg+='<g id="wheelHub" role="button" tabindex="0" aria-label="Open technique list" style="cursor:pointer"><title>Open technique list</title><circle r="52" fill="var(--panel)" stroke="var(--line)"/><text text-anchor="middle" y="4" font-family="Georgia,serif" font-size="32" fill="var(--svgink)">'+count+'</text><text y="21" text-anchor="middle" font-size="8" letter-spacing="1.1" fill="var(--soft)">'+(scope||'TECHNIQUES').toUpperCase()+'</text></g>';
 $('wheel').innerHTML=svg;
 $('wheelHub').onclick=()=>$('listView').click();
 window.wheelLens.attach($('wheel'));
 $('legend').innerHTML=families.map((f,i)=>'<button data-route="family-'+slug(f)+'" style="--t:'+colours()[i]+'"><b>●</b>'+f+'</button>').join('');
 $('allWheel').hidden=!scope;
}
function clearHighlight(){window.wheelLens.reset()}
const routeFor=t=>'t-'+slug(t.name);
const chip=(t)=>'<button data-route="'+routeFor(t)+'">'+esc(t.name)+'</button>';
for(const [id,items] of [['model',data.flatMap(t=>t.models)],['kind',data.map(t=>t.kind)]])for(const v of [...new Set(items)].sort())$(id).add(new Option(v,v));
for(const id of ['model','kind','level'])$(id).onchange=renderIndex;
function fitCue(t){
 const cues=[
 [/Breath/,'They want to notice breathing and feel comfortable doing so. If it feels unsettling, keep eyes open and notice the room instead.'],
 [/Sensory|Attention practice/,'They want to reconnect with what is around them. Let them choose a sight, sound or texture they can comfortably notice.'],
 [/Body/,'They want to notice tension or movement. Ask which part of the body feels comfortable to focus on.'],
 [/Listening/,'They want to feel heard. Stay with their words before offering ideas.'],
 [/Assertive|Interpersonal effectiveness/,'They want to ask for something or set a limit. First check whether speaking up could put them at risk.'],
 [/Worry|Managing worry/,'A worry keeps returning. First check whether a real problem needs action today.'],
 [/Exploring thoughts|Beliefs|Testing predictions/,'They want to check a prediction. Start with one recent moment and take real threats seriously.'],
 [/Stepping back|Working with thoughts|Willingness/,'Trying to settle whether a thought is true has become tiring. They want to notice it without getting pulled in.'],
 [/Approaching feared/,'They want to face something they avoid. Check that the situation is actually safe and the pace is their choice.'],
 [/Planning activity|Starting tasks/,'They know what they want to do but starting feels hard. Choose a step that fits their energy today.'],
 [/Behaviour analysis|Habit/,'A pattern keeps repeating. Look at what happens just before and just after it.'],
 [/Distress|Coping/,'They want help getting through a difficult moment. Check immediate safety before practising.'],
 [/Compassion/,'They are hard on themselves. Ask whether kind words feel welcome or uncomfortable.'],
 [/Social support|Interpersonal patterns|Interpersonal therapy|Family/,'They want to understand a relationship. Check who feels safe to involve and who should stay out.'],
 [/Motivation/,'They feel pulled in two directions. Give both sides room before making plans.'],
 [/values|Values/,'They want help choosing a direction. Ask what matters to them, including family or community commitments.']
 ];
 return cues.find(([re])=>re.test(t.group))?.[1]||t.ready;
}
function fitNotes(t){
 return '<details class="fit"><summary>When would I use this?</summary><p>'+esc(fitCue(t))+'</p><a href="learning.html#compare-'+data.indexOf(t)+'">Compare with '+esc(t.alt)+' →</a></details>';
}
function renderIndex(){
 const query=$('search').value.trim().toLowerCase();
 $('filters').innerHTML=['All',...families].map(f=>'<button data-filter="'+f+'" aria-pressed="'+(f===filter)+'">'+f+'</button>').join('');
 const hits=data.filter(t=>(!$('kind').value||t.kind===$('kind').value)&&(!$('model').value||t.models.includes($('model').value))&&(!$('level').value||t.special===($('level').value==='special'))&&(filter==='All'||t.tags.includes(filter))&&(!$('videoOnly').checked||videos.has(t.name))&&((t.mindful&&'mindfulness'.includes(query))||plainMatch(t,query)||[t.name,t.group,t.summary,t.family,t.models,t.kind,t.source,goals[families.indexOf(t.family)]].join(' ').toLowerCase().includes(query)));
 $('matches').textContent=hits.length+' of '+data.length;
 $('results').innerHTML=hits.map(t=>'<div class="fitRow"><button class="entry" style="--t:'+colours()[families.indexOf(t.family)]+'" data-route="'+routeFor(t)+'"><small>'+esc(t.family)+' · '+esc(t.group)+' · '+t.kind+(t.special?' · Specialised training required':'')+'</small><strong>'+esc(t.name)+'</strong>'+($('definitions').checked?'<span>'+esc(t.summary)+'</span>':'')+'</button>'+fitNotes(t)+'</div>').join('')||'<p>No techniques match these filters.</p>';
}
function renderSaved(){
 $('count').textContent=saved.size;
 $('savedList').innerHTML=data.filter(t=>saved.has(t.name)).map(chip).join('')||'<p>Open a technique and select <strong>Save technique</strong> to add it here.</p>';
}
function renderFilms(){
 const featured=families.map(f=>films.find(v=>data.find(t=>t.name===v.name)?.family===f)).filter(Boolean);
 $('films').innerHTML=(showAllFilms?films:featured).map(v=>'<button class="film" data-route="video-'+slug(v.name)+'"><img loading="lazy" src="'+esc(v.poster)+'" alt=""><strong>'+esc(v.name)+'</strong><small>▶ Watch role-play</small></button>').join('');
 $('moreFilms').textContent=showAllFilms?'Show featured demos':'See all '+films.length+' demos';
}
function filmHtml(v){return '<video controls playsinline preload="metadata" poster="'+esc(v.poster)+'" src="'+esc(v.src)+'" aria-label="'+esc(v.name)+' demonstration"></video><details><summary>Read transcript</summary><p class="transcript">'+esc(v.transcript)+'</p></details>'}
function renderStep(){
 $('stepno').textContent='Step '+(step+1)+' of '+current.t.steps.length;
 $('dots').innerHTML=current.t.steps.map((_,i)=>'<i class="'+(i<=step?'on':'')+'"></i>').join('');
 $('instruction').textContent=current.t.steps[step];
 $('art').innerHTML=window.illustrate(current.t,step);
 $('prev').disabled=!step;$('next').textContent=step===current.t.steps.length-1?'Review the outcome':'Next step';
}
function guideBody(t){
 const v=videos.get(t.name),idx=data.indexOf(t),id=slug(t.name);
 const para=x=>'<p>'+esc(x)+'</p>';
 const source=(text,url)=>'<a rel="noopener noreferrer" href="'+esc(url)+'">'+esc(text)+' ↗</a>';
 const fold=(label,body)=>'<details class="walkthrough"><summary>'+label+'</summary>'+body+'</details>';
 const activity=window.sessionActivities.find(a=>!a.training&&a.suggestions.some(x=>x.technique===t.name));
 const warning=t.special?'<p class="alertTag">Specialist training required. For supervised discussion only.</p>':'';
 const demo=para(t.scene)+'<strong>Client</strong>'+para('“'+t.reply+'”')+'<strong>One possible reply</strong>'+para('“'+t.prompt+'”')+
 (v?'<button data-route="video-'+id+'">▶ Watch the session</button>':'');
 const steps='<div id="art"></div><div class="stephead"><span id="stepno"></span><div id="dots"></div></div><p id="instruction" aria-live="polite"></p><div class="controls"><button id="prev">Previous</button><button id="next" class="primary">Next step</button></div>';
 const practise='<small>'+esc(t.time+' · '+t.material)+'</small><p><a href="experiments.html#try-'+id+'">'+(t.special?'Review with a supervisor':'Try this exercise')+' →</a></p>'+
 (activity&&!t.special?'<button data-route="activity-'+slug(activity.title)+'">'+esc(activity.title)+'</button>':'')+'<p><a href="worksheets.html#sheet-'+id+'">Open fillable worksheet →</a></p>'+quickView(t);
 return '<small>'+esc(t.kind+' · '+t.models.join(' / '))+'</small>'+warning+
 '<h3>Understand</h3>'+para(t.summary)+'<h3>Decide</h3>'+para(t.ready)+'<strong>Pause or reconsider</strong>'+para(t.pause)+
 '<p><a href="learning.html#compare-'+idx+'">Compare with '+esc(t.alt)+' →</a></p>'+
 fold('Demonstrate · A short conversation',demo)+fold('Apply · '+t.steps.length+' illustrated steps',steps)+fold('Practise · Activities and worksheets',practise)+
 '<h3 id="outcome" tabindex="-1">Review</h3>'+para(t.follow)+'<strong>Common mistake</strong>'+para(t.mistake)+
 fold('References',source(t.source,t.url)+(t.sequenceUrl&&t.url!==t.sequenceUrl?'<p>'+source(t.sequenceSource,t.sequenceUrl)+'</p>':'')+para(t.review+'. '+(t.sequenceSource?'Walkthrough reference listed.':'Practice summary only.')+' Teaching examples are illustrative. Checking source access does not verify effectiveness.'))+
 '<div class="bottom"><button id="save">'+(saved.has(t.name)?'Remove from saved':'Save technique')+'</button><button data-route="family-'+slug(t.family)+'">'+esc(t.family)+' family</button></div>';
}
function resolvePanel(key){
 if(key.startsWith('activity-')){const a=window.sessionActivities.find(x=>'activity-'+slug(x.title)===key);if(a)return {type:'activity',a}}
 const family=families.find(f=>'family-'+slug(f)===key);
 if(family)return {type:'family',family};
 if(/^group-\d+$/.test(key)&&groups[+key.slice(6)])return {type:'group',g:groups[+key.slice(6)]};
 if(key==='about')return {type:'about'};
 const t=data.find(t=>[routeFor(t),'video-'+slug(t.name)].includes(key));
 if(t)return {type:key.startsWith('video-')&&videos.has(t.name)?'video':'technique',t};
}
function openPanel(item){
 clearHighlight();current=item;const dlg=$('guide'),body=$('panelContent');
 if(!dlg.open){previousFocus=document.activeElement;dlg.showModal()}
 const {type,t}=item;
 if(t){
  $('family').textContent=t.family+' / '+t.group;$('title').textContent=t.name;
  if(type==='video'){body.innerHTML='<p>Illustrated practice dialogue</p>'+filmHtml(videos.get(t.name))+'<button data-route="'+routeFor(t)+'">Open the step-by-step guide</button>'}
  else{step=0;body.innerHTML=guideBody(t);renderStep();}
 }else if(type==='activity'){
  $('family').textContent=item.a.family+' / '+item.a.minutes+' min';$('title').textContent=item.a.title;window.showActivity(item.a,body);
 }else if(type==='about'){
  $('family').textContent='About';$('title').textContent='How to read the sources';
  body.innerHTML='<p>Each entry lists a practice reference. Some references may require access or further review. Atlas examples, practice sheets and rehearsal times are editorial teaching aids. A named exercise can be one component of a larger therapy. The source describes its intended setting and use.</p><p>The examples and videos are original teaching scenarios. Discuss fit, goals and the person’s response during practice. Use the linked manual for full protocols, training requirements and specialist adaptations.</p><p>The seven technique families are an editorial navigation aid. See the Learning hub for source status and clinical precautions.</p>';
 }else{
  const g=item.g,f=item.family||g.family,subset=g?g.indices.map(i=>data[i]):data.filter(t=>t.family===f);
  $('family').textContent=g?f+' / Practice group':'Technique family';$('title').textContent=g?g.name:f;
  body.innerHTML='<p>'+esc(goals[families.indexOf(f)])+' · '+subset.length+' techniques</p><button data-zoom="'+esc(f)+'">Focus this family on the wheel</button>'+(!g?'<h3>Explore by practice group</h3><div class="chips">'+groups.map((gr,i)=>gr.family===f?'<button data-route="group-'+i+'">'+esc(gr.name)+' ('+gr.indices.length+')</button>':'').join('')+'</div>':'')+'<h3>Techniques in this branch</h3><div class="chips">'+subset.map(chip).join('')+'</div>';
 }
 if(type==='technique' && !$('guideReturn')){const back=document.createElement('button');back.id='guideReturn';back.textContent=window.parent!==window?'Back to previous screen':'Back to results';back.onclick=()=>{if(window.parent!==window)window.parent.postMessage('atlas-return',location.origin);else closePanel();};body.append(back);}
 dlg.scrollTop=0;
}
function route(){const item=resolvePanel(location.hash.slice(1));if(item)openPanel(item);else if($('guide').open)$('guide').close()}
function go(key){if(location.hash==='#'+key)route();else location.hash=key}
function closePanel(){if(window.frameElement?.closest('#resourceReader')){window.parent.postMessage('atlas-return',location.origin);return;}if($('guide').open)$('guide').close();history.replaceState(null,'',location.pathname+location.search);current=null;previousFocus?.focus?.({preventScroll:true})}
function adjacent(delta){
 let keys=current?.type==='activity'?window.sessionActivities.filter(a=>!!a.training===!!current.a.training).map(a=>'activity-'+slug(a.title)):current?.type==='family'?families.map(f=>'family-'+slug(f)):current?.type==='group'?groups.map((_,i)=>'group-'+i):current?.type==='video'?films.map(v=>'video-'+slug(v.name)):data.map(routeFor);
 go(keys[(keys.indexOf(location.hash.slice(1))+delta+keys.length)%keys.length]);
}
function randomTechnique(){go(routeFor(data[Math.floor(Math.random()*data.length)]))}
window.openAtlasGuide=name=>{const t=data.find(t=>t.name===name);if(t)go(routeFor(t))};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-route],[data-filter],[data-zoom],button');if(!b)return;
 if(b.dataset.route)return go(b.dataset.route);
 if(b.dataset.zoom){scope=b.dataset.zoom;closePanel();drawWheel();$('map').scrollIntoView();return}
 if(b.dataset.filter){filter=b.dataset.filter;renderIndex();$('filters').querySelector('[aria-pressed=true]').focus();return}
 switch(b.id){
 case 'prev':if(step>0){step--;renderStep()}break;
 case 'next':if(step<current.t.steps.length-1){step++;renderStep()}else $('outcome').focus();break;
 case 'save':{const n=current.t.name;if(saved.has(n))saved.delete(n);else saved.add(n);try{localStorage.setItem('atlas-saved',JSON.stringify([...saved]))}catch{}b.textContent=saved.has(n)?'Remove from saved':'Save technique';renderSaved();break}
 case 'theme':document.documentElement.classList.toggle('light');try{localStorage.setItem('atlas-theme',document.documentElement.classList.contains('light')?'light':'dark')}catch{}drawWheel();renderIndex();break;
 case 'allWheel':scope='';drawWheel();break;
 case 'moreFilms':showAllFilms=!showAllFilms;renderFilms();break;
 case 'close':closePanel();break;
 case 'backEntry':adjacent(-1);break;
 case 'forwardEntry':adjacent(1);break;
 case 'shuffle':case 'random':randomTechnique();break;
 case 'start':go('video-'+slug(films[0].name));break;
 }
});
$('guide').addEventListener('cancel',e=>{e.preventDefault();closePanel()});
$('guide').addEventListener('close',()=>{$('panelContent').querySelector('video')?.pause()});
function onGuideBackdrop(e){
 const guide=$('guide');
 if(e.target!==guide)return false;
 const {left,right,top,bottom}=guide.getBoundingClientRect();
 return e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom;
}
let startedOutside=false;
$('guide').addEventListener('pointerdown',e=>{startedOutside=onGuideBackdrop(e)});
$('guide').addEventListener('click',e=>{
 if(startedOutside&&onGuideBackdrop(e))closePanel();
 startedOutside=false;
});
document.addEventListener('keydown',e=>{
 if(e.target.closest('input,select,textarea,video')||e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.target.matches('#wheel [role=button]')&&['Enter',' '].includes(e.key)){e.preventDefault();if(e.target.id==='wheelHub')$('listView').click();else go(e.target.dataset.route)}
 if(!current||!$('guide').open)return;
 if(e.key==='ArrowLeft')adjacent(-1);if(e.key==='ArrowRight')adjacent(1);if(e.key.toLowerCase()==='r')randomTechnique();
});
$('search').oninput=renderIndex;$('videoOnly').onchange=renderIndex;$('definitions').onchange=renderIndex;
document.querySelectorAll('.total').forEach(el=>el.textContent=data.length);
window.addEventListener('hashchange',route);drawWheel();renderIndex();renderSaved();renderFilms();window.initPractice();window.initActivities();route();
