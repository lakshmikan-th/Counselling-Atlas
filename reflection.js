(()=>{
const patterns=[
['Feeling unheard','not listening|don.t listen|no one listens|nobody listens|don.t understand me|not hearing','I may have missed something important. What would you like me to hear before we go further?','Invite correction before trying to solve the problem.'],
['Declining an exercise','no more worksheets|don.t want (?:another|to do|a worksheet)|hate homework|not ready|stop asking','We can pause here. What would feel more useful to you right now?','Respect the choice to stop and check what fits.'],
['A difficult decision','should i|what do i do|tell me (?:what|whether)|can.t decide|torn between','It sounds like you’re looking for a way forward. What matters most to you in this decision?','Explore priorities while leaving the decision with the person.'],
['Feeling stuck','same thing|nothing changes|tried everything|nothing works|stuck','It sounds like you’ve been going round in circles. What part of this feels hardest to keep facing?','Acknowledge the repetition before suggesting another task.'],
['Uncertainty','i don.t know|no idea|not sure|can.t explain|no words','It’s okay if you don’t have the words yet. Would you like a little time, or a smaller question?','Make space for silence and offer a choice.'],
['Fear of failure','fail|not good enough|disappoint|let .* down|not enough','It sounds like there’s a lot riding on this for you. What would it mean to you if it didn’t go the way you hoped?','Explore what is at stake without deciding the outcome.'],
['Academic pressure','exam|marks|grades|study|studying|assignment|college|school','What part of the pressure around your studies feels hardest to manage right now?','Invite one specific example before discussing study strategies.'],
['Feeling alone','lonely|alone|isolated|no friends|left out|nobody cares','It sounds like you’re missing a sense of connection. When do you notice that feeling most?','Check what connection means to this person.'],
['Grief','passed away|died|bereav|grief|lost my (?:mother|father|partner|friend|dad|mum|mom)','I’m sorry for your loss. Would you like to talk about the person, or about what today has been like?','Let the person set the pace and focus.'],
['Sleep','sleep|insomnia|awake|waking up','Could you walk me through what usually happens on a difficult night?','Explore the pattern before assuming a cause.'],
['Repeated thoughts','replay|overthink|can.t stop thinking|going over|keeps coming back','When your mind goes back to that moment, which part keeps catching your attention?','Find the recurring detail without arguing with it.'],
['Anger and conflict','angry|anger|shout|yell|snapped|furious','What happened just before you noticed the anger rising?','Explore the feeling while keeping behaviour and its effects open for discussion.'],
['Setting limits','say no|saying no|boundar|people.pleas','What do you imagine might happen if you said no?','Check the consequences and whether speaking up feels safe.'],
['Relationships','relationship|partner|husband|wife|friend|break.?up|argument','Which part of what happened between you has stayed with you most?','Ask about the person’s experience before assuming what the other person intended.'],
['Family expectations','parents|family|mother|father|mum|mom|dad','What do you wish your family understood about your side of this?','Invite the person’s priorities without assuming family involvement is wanted.'],
['Workload','workload|office|boss|deadline|burnt out|burnout|overwhelm','It sounds like a lot is competing for your attention. What feels most pressing today?','Let the person choose a starting point.'],
['Avoiding a task','procrastinat|putting off|can.t start|keep avoiding','When you sit down to start, what tends to happen first?','Look for the sticking point without judging motivation.'],
['Worry','anxi|worry|worried|panic|afraid|scared|nervous|stress','When this feeling shows up, what do you notice first?','Explore the experience without assuming a diagnosis.'],
['Low mood','sad|depress|low mood|lost interest|no energy|empty|hopeless','What has an ordinary day been like for you since you started feeling this way?','Explore the impact and check safety directly.'],
['Self-criticism','hate myself|worthless|stupid|my fault|ashamed|guilt','You sound very hard on yourself. What happened that led you to see yourself that way?','Acknowledge the pain without endorsing the judgement.']
];
window.reflectLine=(text,goal=0)=>{
 const clean=text.trim().replace(/\s+/g,' '),risks=safetyTopics(clean);
 if(risks.length)return {risks};
 const choices=[
 [/\b(?:just listen|only want you to listen|need you to listen|don.t want (?:any )?advice|no advice|please don.t ask|stop asking|need (?:some )?silence)\b/i,'They want space','Okay. I’ll listen. Take your time.','Give them a moment. Another question may feel like pressure.','Let the silence stand. Wait for them to choose what comes next.'],
 [/\b(?:you.re not listening|you don.t (?:get|understand)|that.s not what i meant|you misunderstood|you made me feel worse)/i,'They felt misunderstood','I’m sorry I missed what you meant. I’ll slow down.','Acknowledge your part before explaining yourself.','If they want to continue, try “What did I miss?”'],
 [/\b(?:my (?:friend|sister|brother|partner|daughter|son|mother|father|colleague|roommate|wife|husband)|they|she|he) (?:is |seems |feels |has been |keeps |looks |says |told me |was )?(?:worri|anxious|scared|afraid|depress|sad|panic|struggl|stress|upset|crying|can.t sleep|nervous)/i,'They’re talking about someone else','What have you noticed about them that you’d like to talk about?','The feeling may belong to the other person. Leave room for the speaker’s own experience.','You could also ask “How has this been for you?”'],
 [/\b(?:i don.t know|i have no idea|i.m not sure)(?: anymore| what to say)?[.!? ]*$/i,'They’re unsure','It’s okay to take a moment. We don’t have to find the words right away.','They may need time. A repeated question can feel like a test.','If they want help starting, invite one small example from today.'],
 [/\b(?:not ready to talk|don.t want to talk|can we stop|need a break)/i,'They want to pause','Of course. We can stop here.','Respect their choice about what to share.','Wait for permission before coming back to this.'],
 [/\b(?:what should i do|tell me what to do|can you give me advice)/i,'They want guidance','Would it help to look at the options together?','Find out what kind of help they want before offering ideas.','Try “What have you already considered?”']
 ];
 for(const [re,topic,reply,reason,tip] of choices)if(re.test(clean))return {topic,reply,reason,tip,cue:clean.match(re)[0],other:[],risks:[]};
 const clauses=clean.split(/[.!?;]|\bbut\b/i).map(x=>x.trim()).filter(Boolean);
 const matches=patterns.filter(([,p])=>clauses.some(c=>nonNegated(p,c)||new RegExp('^(?:'+p+')','i').test(c)));
 const [topic,pattern,base,reason]=matches[0]||['Clarify the client’s meaning','','What would you most like me to understand about this?','No clear topic matched. Ask what the person means instead of guessing.'];
 const fragment=clauses.find(c=>pattern&&new RegExp(pattern,'i').test(c))||clauses[0]||clean;
 const quote=fragment.split(/\s+/).slice(0,15).join(' ')+(fragment.split(/\s+/).length>15?'…':'');
 const lead='You said, “'+quote+'”. ';
 const options=[base,base.split(/[.!] +/).at(-1),'Would you like to stay with that for a moment, or talk about what might help next?','Have I understood what matters to you here, or is there something I’ve missed?'];

 if(/^(Would|Could you|Can we)/i.test(options[1]))options[1]='What would you like to say more about?';
 return {topic,reason,reply:(goal>0||!pattern?lead:'')+options[goal],other:matches.slice(1,3).map(x=>x[0]),risks:[]}
};
})();
