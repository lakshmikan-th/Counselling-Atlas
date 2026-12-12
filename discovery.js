// Everyday descriptions are navigation shortcuts to the named guides.
const everyday = [
 [/put.*off|procrastinat|can.t start|unable to start|avoid.*work|delay.*task/,['Graded tasks','Five-minute start','Challenging delay excuses']],
 [/too much to do|overwhelm|don.t know where to start/,['Task prioritisation','Graded tasks']],
 [/what if|can.t stop thinking|overthink|keep.*worry/,['Worry tree','Worry time','Cognitive defusion']],
 [/fail|think.*worst|beat.*myself up|not good enough/,['Thought record','Evidence checking','Self-kindness']],
 [/won.t get out of bed|no motivation|lost interest/,['Activity monitoring','Activity scheduling','Five-minute start']],
 [/can.t sleep|up all night|poor sleep/,['Sleep diary','Sleep stimulus control']],
 [/say no|saying no|stand up for|people.pleas/,['Assertive refusal','DEAR MAN request','FAST self-respect skill']],
 [/keep arguing|fight.*partner|feel unheard/,['Communication analysis','Reflective listening','Interpersonal role-play']],
 [/lose my temper|lash out|snapp?ing at/,['STOP skill','Emotion labelling','Behaviour chain analysis']],
 [/can.t focus|mind wander|feel disconnected/,['Room orientation','Mindful noting','Feet on the floor']],
 [/feel lost|no direction|what matters/,['Values by life area','Values card sort','Choice point']],
 [/feel alone|no friends|feel isolated/,['Social connections map','Joining a conversation']],
 [/checking again|need reassurance/,['Reducing reassurance seeking','Uncertainty practice']]
];
function plainMatch(t,q){return everyday.some(([pattern,names])=>pattern.test(q)&&names.includes(t.name));}
const worksheetPairs=[
 [/thought record|evidence checking|thinking styles|perspective taking/i,['Thought Diary 1','Thought Challenge Sheet: 7 column','Core Beliefs Worksheet']],
 [/activit|graded tasks|five-minute|delay excuses|prioritis|momentum/i,['Weekly Activity Schedule','Procrastination Cycle','Weekly Goals Record']],
 [/worry|uncertainty|reassurance/i,['Postpone Your Worry','Accepting Uncertainty','Challenging Intolerance of Uncertainty']],
 [/exposure|situational|safety behaviours/i,['Feared Situation Hierarchy','Exposure Homework Sheet']],
 [/distress|self-sooth|STOP skill|willing|acceptance|urge/i,['Dealing with Distress 5 column DBT worksheet','Coping Resources']],
 [/sleep/i,['Sleep diary','Activity & Rest Diary']],
 [/compassion|self-kind|critic/i,['Self Compassion Thought Record Sheet','Critical Voice Thought Record Sheet']],
 [/belief|self-worth|positive qualit/i,['Core Beliefs Worksheet','Positive Qualities Record']],
 [/problem solv|solution analysis/i,['Problem Solving Worksheet','Problem / Goal Framework']],
 [/interpersonal|communication|relationship|assertive|DEAR MAN|GIVE |FAST |boundary/i,['Relationship Worksheet','Problem / Goal Framework']],
 [/breath|relaxation/i,['Monitoring Relaxation','Breathing Rate Record']],
 [/values|committed action|choice point/i,['Finding Meaning in Life','ACT Worksheet']]
];
const relatedByFamily={Grounding:['Coping Resources','Monitoring Relaxation'],Cognitive:['Thought Diary 1','Making the Connection'],Behavioural:['Goal Setting Worksheet','Homework Practice Record'],Emotional:['Mood Diary 3 columns','Coping Resources'],Relational:['Relationship Worksheet','Goal Setting Worksheet'],Values:['Finding Meaning in Life','Goal Setting Worksheet']};
const worksheetNotes={'Thought Diary 1':'Map an event, belief and emotional response.','Thought Challenge Sheet: 7 column':'Explore evidence and write a balanced response.','Core Beliefs Worksheet':'Examine a broader belief behind recurring thoughts.','Weekly Activity Schedule':'Plan activities across the week.','Procrastination Cycle':'Map the pattern around delaying a task.','Weekly Goals Record':'Track a small agreed action.','Relationship Worksheet':'Explore a relationship alongside this technique.','Finding Meaning in Life':'Reflect on personal meaning and direction.','Coping Resources':'Identify available coping supports.'};
function quickView(t){
 const rule=worksheetPairs.find(([pattern])=>pattern.test(t.name));
 const names=rule?.[1]||relatedByFamily[t.originalFamily||t.family]||[];
 const matches=names.map(name=>pdfWorksheets.find(p=>p.title.trim()===name)).filter(Boolean);
 const check={Mindfulness:'Which focus feels comfortable today? Would the client prefer a sound, movement or another anchor?',Grounding:'Which sensory cues feel comfortable and accessible today?',Cognitive:'Which recent moment would the client like to understand?',Behavioural:'Is the proposed task safe, meaningful and manageable?',Emotional:'Does the client want to explore the feeling or manage its intensity first?',Relational:'What matters in this interaction, and does speaking directly feel safe?',Values:'Is this direction personally meaningful to the client?'}[t.family];
 return '<h3>Quick view</h3><strong>When to consider it</strong><p>'+esc(t.summary)+'</p><strong>What you could say</strong><p>'+esc(t.prompt)+'</p><strong>What to check first</strong><p>'+esc(check)+'</p><h3>'+(rule?'Related PDF worksheets':'Companion PDFs for this session goal')+'</h3>'+matches.map(p=>'<a class="pdfmatch" rel="noopener" href="'+esc(p.url)+'">'+esc(p.title)+'<small>'+esc(worksheetNotes[p.title]||p.topic+' practice sheet')+' · '+esc(p.source)+'</small></a>').join('');
}
window.addEventListener('DOMContentLoaded',()=>{
 const map=document.getElementById('map'),list=document.getElementById('library'),search=document.getElementById('search');
 function view(showList){map.hidden=showList;list.hidden=!showList;wheelView.setAttribute('aria-pressed',String(!showList));listView.setAttribute('aria-pressed',String(showList));}
 wheelView.onclick=()=>view(false);listView.onclick=()=>view(true);
 search.addEventListener('input',()=>view(true));
 function section(){
 const id=location.hash.slice(1),target=document.getElementById(id);
 if(id==='library')view(true);
 if(id==='map')view(false);
 const details=target?.closest('details');if(details){details.open=true;target.scrollIntoView();}
 }
 view(location.hash==='#library');section();window.addEventListener('hashchange',section);
 document.querySelector('a[href="#mine"]').addEventListener('click',()=>{document.getElementById('savedDrawer').open=true;});
});
