(()=>{
const all=window.techniques,root=document.getElementById('hubBody'),nav=document.getElementById('hubNav');
const topics={simulate:'Response simulator',stuck:'When the client says…',compare:'Compare techniques',road:'Session roadmap',safety:'Clinical precautions',supervision:'Supervision',culture:'Cultural adaptation',evidence:'Evidence library'};
function el(parent,tag,txt,cls){let n=document.createElement(tag);n.textContent=txt||'';if(cls)n.className=cls;parent.append(n);return n}
function a(p,txt,url){let n=el(p,'a',txt);n.href=url;return n}
function btn(p,txt,fn){let n=el(p,'button',txt);n.onclick=fn;return n}
function card(p,name,txt){const box=el(p,'article');el(box,'h3',name);el(box,'p',txt);return box}
const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function select(p,title,items){let l=el(p,'label',title),s=el(l,'select');for(const x of items)s.add(new Option(x,x));return s}
for(const [key,label] of Object.entries(topics))a(nav,label,'#'+key);
a(nav,'5Ps formulation ↗','case.html#formulation');
const scenes=[
['Silence','I don’t know.','I can wait. Would you like quiet for a moment, or a smaller question?','Why don’t you know?','A pause offers control. Repeated “why” questions can sound like a demand.','A smaller question, please.','What happened just before you came here?','Let’s go right back to childhood.','Stay with the agreed smaller scope.'],
['Repeated answers','It’s the same thing every day.','Tell me again, from the beginning.','We keep coming back to “the same”. What feels important for me to hear there?','Acknowledge the repetition without treating it as defiance.','Nobody seems to listen.','I may have missed something too. What should I slow down on?','Let’s set that aside and make a plan.','Repair the missed connection before changing tasks.'],
['Declining a task','I don’t want another worksheet.','We can leave it. What was unhelpful last time?','Try one more and then we’ll decide.','Respect a refusal immediately and invite feedback.','It felt like homework and I already have enough.','I’ll send a shorter sheet.','Would talking it through here work better, or would you prefer to move on?','Ask what fits before replacing the assignment.'],
['Validation and limits','I shouted because they ignored me.','They deserved it.','Being ignored hurt. Can we look at what happened when you shouted?','Validate the feeling while leaving room to examine the action and its consequences.','I’m worried I scared them.','Can we check everyone’s safety and what needs attention now?','At least you feel sorry.','Check safety before considering repair.'],
['Uncertainty','Just tell me whether to quit my job.','I can help you weigh it up. What makes it feel urgent today?','You should resign.','Keep the decision with the client and explore urgency.','My parents depend on my income.','You have to put yourself first.','How would you like their needs to enter the decision?','Explore the significance of family obligations without assuming the answer.'],
['A safety disclosure','I wish I wouldn’t wake up.','Let’s work on sleep first.','Thank you for telling me. Are you thinking about suicide right now?','Pause routine work and ask directly. Follow the service’s safety protocol.','Yes, right now.','I’ll stay with you while we arrange urgent help.','Can we check in next week?','Activate urgent support and qualified assessment now. This vignette is only an opening exchange.'],
['Privacy and safety','My partner checks every message.','Is it private and safe to talk right now?','Invite them to our next session.','Check privacy before exploring possible coercion.','They’re beside me.','Tell me exactly what they do.','We can pause here. Would another time work?','Avoid exposing the person to further danger. Follow safeguarding guidance and use a safe channel.'],
['Rupture','You’re not listening either.','I’m sorry I missed you. What did I get wrong?','I was only trying to help.','Make room for correction without defending your intent.','You’re trying to fix everything.','Would you like me to simply listen for a while?','Let’s try another solution.','Check how the client wants you to respond.']
];
const prefs={};
const practice={line:'',reply:'',history:[],goal:0};
function sim(){
 const modes=el(root,'div','','bar'),own=btn(modes,'My situation',()=>show(false)),examples=btn(modes,'Guided examples',()=>show(true)),area=el(root,'div');
 function show(example){
 own.setAttribute('aria-pressed',!example);examples.setAttribute('aria-pressed',example);area.replaceChildren();
 if(example){guided(area);return}
 const intro=el(area,'p','Enter a fictional client’s words. Get a suggested reply or write your own first. Atlas matches English phrases locally and can miss context.','muted');
 const holder=el(area,'div'),urgent=el(area,'div');
 const trail=el(area,'div','','turns');
 practice.history.forEach(([line,reply,suggestion],i)=>{const d=el(trail,'details','','fold');el(d,'summary','Exchange '+(i+1)+' · '+line.slice(0,52));el(d,'p','Client · '+line);el(d,'p','You · '+reply);if(suggestion)el(d,'p','Atlas · '+suggestion)});
 const box=el(area,'article'),goal=select(box,'What do you want to practise?',['Show I’m listening','Ask an open question','Offer a choice','Check I understood']);
 goal.selectedIndex=practice.goal;
 function input(title,value,placeholder,save,parent=box){
 const field=el(el(parent,'label',title),'textarea');field.rows=3;field.value=value;field.placeholder=placeholder;field.autocomplete='off';field.spellcheck=false;field.oninput=()=>{save(field.value);feedback.replaceChildren();check.disabled=!line.value.trim()||!reply.value.trim()};return field}
 const line=input(practice.history.length?'What does the client say next?':'What does the client say?',practice.line,'Write your own line, or use a starter below.',x=>practice.line=x);
 const starters=el(box,'details');el(starters,'summary','Need an idea? Choose a starter');
 for(const s of scenes)btn(starters,s[0],()=>{if(line.value.trim()){line.value+=' '+s[1]}else line.value=s[1];line.oninput();starters.open=false;line.focus()});
 const suggestBox=el(box,'div','','suggestBox');
 el(suggestBox,'h3','Suggested reply');
 el(suggestBox,'small','Atlas looks for familiar words in this turn. It can miss meaning or danger. Use fictional examples and check your own understanding.');
 const suggest=btn(suggestBox,'Suggest a reply',showSuggestion),result=el(suggestBox,'div');result.setAttribute('aria-live','polite');
 let lastSuggestion='';
 function invalidate(){lastSuggestion='';result.replaceChildren();suggest.disabled=!line.value.trim()}
 function showSuggestion(){
 invalidate();if(!line.value.trim())return;
 const c=learner();
 if(c.crisis){showRisk();urgent.scrollIntoView({block:'start'});return}
 const r=sessionGuide.response(line.value,practice.goal,c);
 if(r.risks.length){el(result,'strong','Pause for safety');for(const [,,message] of r.risks)el(result,'p',message);a(result,'Open safety guidance','#safety');return}
 lastSuggestion=r.reply;
 el(result,'small','Possible focus · '+r.topic);
 el(result,'blockquote',r.reply,'lead');el(result,'p',r.reason);
 if(r.tip){el(result,'strong','What stood out');el(result,'p','“'+r.cue+'” · '+r.tip)}
 else if(r.other.length)el(result,'p','More than one thing came up. Let them choose where to start.');
 if(!r.tip){const outline=el(result,'details','','sessionFold');el(outline,'summary','Session steps and activity');sessionGuide.plan(outline,c)}
 symptomGuide(result,c);
 sessionGuide.review(result,c);
 if(r.other.length)el(result,'small','Other possible themes · '+r.other.join(' · '));
 }
 const changed=line.oninput;line.oninput=()=>{changed();invalidate()};invalidate();
 const ownBox=el(area,'article','','ownReply');el(ownBox,'h3','My response');
 const reply=input('How would you reply?',practice.reply,'Use your own words. You can edit them after feedback.',x=>practice.reply=x,ownBox);
 const actions=el(ownBox,'div','','actions'),check=btn(actions,'Review my reply',review),feedback=el(ownBox,'div');
 check.className='primary';check.disabled=!line.value.trim()||!reply.value.trim();feedback.setAttribute('aria-live','polite');
 function learner(){
 const c=sessionGuide.infer(line.value,prefs);
 if(!prefs.age&&!c.b&&!c.unclear&&practice.history.length){
 const past=sessionGuide.infer(practice.history.map(x=>x[0]).join('. '),prefs);
 if(past.b)Object.assign(c,{b:past.b,minor:past.minor,young:past.young});
 }
 return c
 }
 function showRisk(){const c=learner();urgent.replaceChildren();if(c.crisis)sessionGuide.crisis(urgent,c)}
 sessionGuide.controls(holder,prefs,()=>{invalidate();feedback.replaceChildren();showRisk()});
 line.addEventListener('input',showRisk);showRisk();
 goal.onchange=()=>{practice.goal=goal.selectedIndex;feedback.replaceChildren();invalidate()};
 btn(actions,'Clear practice',()=>{Object.assign(prefs,{age:0,support:0,mode:0});Object.assign(practice,{line:'',reply:'',history:[],goal:0});show(false)});
 function review(){
 feedback.replaceChildren();
 const text=reply.value.trim(),client=line.value.trim(),risk=safetyTopics(client+' '+text);
 if(learner().crisis||risk.length||sessionGuide.infer(text).crisis){sessionGuide.crisis(feedback,learner());return}
 const info=el(feedback,'div','','response');
 const context=sessionGuide.response(client,practice.goal,learner());
 if(learner().minor)el(info,'p','Use one short idea at a time. Could the child or teen answer in their preferred way, including without speaking?');
 if(context.tip){
 el(info,'h3','Does your reply fit what they asked for?');
 el(info,'p',context.reason);
 el(info,'p',context.topic==='They want space'&&/\?|\bshould\b/i.test(text)?'Try dropping the question or advice. Read the shorter reply aloud and leave a little silence.':context.tip);
 }else{
 const goals=[
 ['Reflect one detail',/\b(sounds like|it seems|you feel|you felt|you.re|you are|i hear|you said|you mentioned)\b/i,'Try reflecting one part of their experience before asking for more.','“It sounds like ___ has been difficult. Have I got that right?”'],
 ['Invite a fuller answer',/\b(what|how|tell me|walk me through|describe)\b/i,'Try one question starting with “what” or “how”.','“What would you like me to understand about that moment?”'],
 ['Make room for choice',/\b(prefer|would you like|rather|okay if|up to you|your choice|we could|we can|or would)\b/i,'Offer more than one way forward, including a pause.','“Would you like to talk more about it, or pause here?”'],
 ['Invite correction',/\b(did i|have i|am i|does that|is that|correct me|what did i miss|got that)\b/i,'Leave room for the person to correct your understanding.','“I heard ___. What did I miss?”']
 ];
 const [label,re,hint,sample]=goals[practice.goal];
 el(info,'h3',label);
 const match=text.match(re);
 el(info,'p',match?'You used “'+match[0]+'”. Read it aloud. Does the rest of the sentence leave space for the client’s view?':hint);
 if((text.match(/\?/g)||[]).length>1)el(info,'p','You asked several questions. Which one matters most right now?');
 if(/\b(should|must|have to|just relax|calm down|at least)\b/i.test(text))el(info,'p','Try replacing advice or reassurance with a choice or an invitation.');
 if(text.split(/\s+/).length>38)el(info,'p','Try a shorter version so the client has room to respond.');
 }
 if(!lastSuggestion)showSuggestion();
 const compare=el(info,'div','','comparison');
 for(const [title,value] of [['My response',text],['Suggested reply',lastSuggestion]]){const col=el(compare,'div');el(col,'strong',title);el(col,'p',value)}
 el(info,'small','Which words would you keep, and what might you change?');
 const row=el(feedback,'div','','actions');btn(row,'Revise my reply',()=>reply.focus());
 btn(row,'Continue the conversation →',()=>{practice.history.push([client,text,lastSuggestion]);practice.line='';practice.reply='';show(false);area.querySelector('textarea').focus()}).className='primary';
 }
 }
 show(false);
}
function guided(root){
 const picker=select(root,'Example situation',scenes.map(s=>s[0])),box=el(root,'article');
 function start(){box.replaceChildren();const s=scenes[picker.selectedIndex];
 function turn(i){const j=i?5:1;el(box,'small','Exchange '+(i+1)+' of 2');el(box,'p','“'+s[j]+'”','lead');
 const lab=el(box,'label','Try your own response first (optional)'),field=el(lab,'textarea');field.rows=2;field.placeholder='Compare your words with the examples below.';
 const group=el(box,'div','','options');for(const k of [1,2])btn(group,s[j+k],()=>{
 for(const b of group.children)b.disabled=true;
 const correct=(i?[1,1,2,1,2,1,2,1]:[1,2,1,2,1,2,1,1])[picker.selectedIndex];
 group.children[correct-1].className='correct';if(k!==correct)group.children[k-1].className='miss';
 el(box,'p',s[j+3],'response');field.readOnly=true;
 if(!i){const next=btn(box,'Continue from the highlighted example',()=>{next.remove();turn(1)})}else{el(box,'p','What would you check before continuing? Compare your draft with the highlighted response.');btn(box,'Replay',start);btn(box,'Next situation →',()=>{picker.selectedIndex=(picker.selectedIndex+1)%scenes.length;start()})}
 })}
 turn(0)}
 picker.onchange=start;start()
}
function compare(index){
 const rows=el(root,'div','','fields'),names=all.map(t=>t.name).sort(),one=select(rows,'First guide',names),two=select(rows,'Compare with',names);
 one.value=all[index]?.name||'Thought record';two.value=all[index]?.alt||'Cognitive defusion';
 const panel=el(root,'div','','grid');
 function paint(){panel.replaceChildren();if(one.value===two.value){el(panel,'p','Choose two different guides.');return}
 for(const s of [one,two]){let t=all.find(t=>t.name===s.value),b=card(panel,t.name,t.summary);
 for(const [title,v] of [['Approach',t.models.join(' · ')],['Prerequisite',t.ready],['Try asking',t.prompt],['Pause if needed',(t.special?'Specialised training required. ':'')+t.pause],['Review',t.follow]]){el(b,'strong',title);el(b,'p',v)}
 a(b,'Open guide ↗','./#t-'+slug(t.name))}}
 one.onchange=two.onchange=paint;paint()
}
const pages={
 road:[['01 · Agree on the setting','Check privacy, roles, informed consent, confidentiality and its limits. Ask what would make the conversation more comfortable.'],['02 · Listen and clarify','Start with the client’s words. What would make today useful? Check safety directly whenever indicated, including at the outset.'],['03 · Develop a shared picture','Explore context, recent changes, patterns, strengths and the client’s own explanation. Invite correction.'],['04 · Choose together','Offer options within your competence, including continuing to listen. Ask permission before trying one.'],['05 · Review the impact','What did the client notice? Stop, adapt or revisit the goal if it did not fit.'],['06 · Close and follow up','Summarise, check for misunderstandings, agree on support and follow-up. Document through approved systems.']],
 safety:[['Safety comes before technique selection','Use direct, age-appropriate assessment and your service’s procedures. A keyword match, a score or an absence of alerts cannot establish safety.'],['Suicide or self-harm','Ask directly about current thoughts, intent, planning, access, recent actions and supports. Current suicidal thoughts need urgent clinical assessment. For immediate danger or a medical emergency, activate local emergency support. Do not leave someone in immediate danger alone when safe to remain.'],['Possible abuse or coercion','Check whether it is safe and private to speak. Listen, validate and ask about immediate needs, injury and safe support. Avoid joint exercises when coercion may be present. Follow safeguarding procedures for children and vulnerable people.'],['Competence and consent','Before exposure, trauma work, family interventions or medical-adjacent work, check training, supervision, relevant health considerations and consent. A lack of a training badge does not establish competence.'],['Pause and repair','If distress rises or consent changes, stop the task. Ask what would feel helpful, review current safety and consult a supervisor or refer when appropriate.']],
 culture:[['Language preference','Ask which language feels most natural for the topic. Reuse the person’s own expression before offering a clinical term.'],['Tanglish · Clarification','“Neenga ‘pressure’ nu sonneenga. Adhu unga day-to-day life-la eppadi theriyudhu?”\nYou mentioned pressure. How does it show up in your day?'],['Tanglish · Permission','“Oru chinna exercise try pannalama, illa innum konjam pesalama?”\nWould you like to try a short exercise or talk a little longer?'],['Family and autonomy','“Indha decision-la unga family-oda karuthuku evlo idam kudukkanumnu neenga ninaikkireenga?”\nHow much weight would you like to give your family’s views? Check consent before involving anyone.'],['College and workplace settings','Clarify who arranged the session, what information may be shared and what stays private. Check cost, language, disability, power and scheduling constraints. Avoid assumptions based on background.']]
};
const references=[['NIMH · Adult outpatient suicide safety assessment','https://www.nimh.nih.gov/research/research-conducted-at-nimh/asq-toolkit-materials/adult-outpatient/adult-outpatient-brief-suicide-safety-assessment-guide'],['NICE · Self-harm assessment and care','https://www.nice.org.uk/guidance/ng225/chapter/Recommendations'],['WHO · First-line support for intimate partner violence','https://www.who.int/publications/i/item/WHO-RHR-14.26/'],['IOCDF · ERP overview','https://iocdf.org/about-ocd/ocd-treatment-guide/exposure-response-prevention/']];
function refs(){const box=el(root,'article');el(box,'h3','Professional references');for(const [title,url] of references)a(el(box,'p'),title+' ↗',url)}
function evidence(){
 el(root,'p','192 guides · Editorial review, December 2026. Retrieval checks indicate whether text was returned for a linked document. They cannot establish fidelity, therapist uptake or efficacy. A failed check can also reflect access restrictions.');
 el(root,'p',all.filter(t=>t.review==='Source access needs review').length+' guides have at least one reference that needs an access check. '+all.filter(t=>!t.sequenceSource).length+' have no separate walkthrough reference. These groups can overlap.','muted');
 const input=el(el(root,'label','Search guides, approaches or publishers'),'input');input.type='search';
 const filter=select(root,'Source status',['All guides','Source access needs review','Source text retrieved','No separate walkthrough reference','Specialised training required']);
 const count=el(root,'p'),list=el(root,'div');
 function draw(){list.replaceChildren();const rows=all.filter(t=>[t.name,t.source,t.models,t.sequenceSource].join(' ').toLowerCase().includes(input.value.trim().toLowerCase())&&[true,t.review===filter.value,t.review===filter.value,!t.sequenceSource,t.special][filter.selectedIndex]);
 count.textContent=rows.length+' guides';for(const t of rows){const d=el(list,'details','','fold');el(d,'summary',t.name+' · '+t.review);el(d,'p',t.kind+' · '+t.models.join(' / '));a(el(d,'p'),t.source+' ↗',t.url);if(t.sequenceSource)a(el(d,'p'),'Walkthrough · '+t.sequenceSource+' ↗',t.sequenceUrl||t.url);else el(d,'p','Practice summary only. Check the original manual before use.');a(d,'Open guide ↗','./#t-'+slug(t.name))}}
 filter.onchange=input.oninput=draw;draw();refs()
}
function render(){
 const [route,id]=location.hash.slice(1).split('-'),key=Object.hasOwn(topics,route)?route:'simulate';root.replaceChildren();for(const x of nav.children)x.setAttribute('aria-current',x.hash==='#'+key?'page':'false');
 el(root,'h2',topics[key]);
 if(key==='simulate')sim();
 if(key==='compare')compare(Number(id));
 if(key==='evidence')evidence();
 if(key==='stuck')for(const s of scenes){const b=card(root,s[0],'“'+s[1]+'”');const d=el(b,'details');el(d,'summary','Show an example response');el(d,'p',s[[2,3,2,3,2,3,2,2][scenes.indexOf(s)]]);el(d,'small',s[4]);btn(b,'Practise with this line',()=>{practice.line=s[1];practice.reply='';location.hash='simulate'})}
 if(pages[key])for(const [title,txt] of pages[key])card(root,title,txt);
 if(key==='safety'){sessionGuide.crisis(root,sessionGuide.infer(''));refs()}
 if(key==='road')a(root,'Build a 5Ps formulation ↗','case.html#formulation');
 if(key==='supervision'){
 el(root,'p','Reflect on a fictional case. These fields clear when you switch topics or reload. Use approved clinical systems for records.');
 const f=el(root,'form');for(const text of ['Which moment left you uncertain?','What did you notice in yourself?','What assumptions or power differences influenced your response?','What safety, consent or competence questions remain?','What would you ask your supervisor?','What would you try differently, and how would you review it?']){const field=el(el(f,'label',text),'textarea');field.rows=2}
 const reset=el(f,'button','Clear reflections');reset.type='reset'}
}
if(window.frameElement?.closest('#resourceReader'))document.querySelector('header').hidden=true;
window.addEventListener('hashchange',render);render();
})();
