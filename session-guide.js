(()=>{
const bands=['Use age in the description','0–5 · Early years','6–11 · Child','12–17 · Teen','18–64 · Adult','65+ · Older adult'];
const supports=['Use words in the description','Autism / ASD','ADHD','Autism and ADHD','Learning or communication','Memory or neurological changes','No specific adaptation'];
const modes=['Choose a focus together','Several concerns at once','Safety or crisis now'];
const refs=[
 ['NIMH · Suicide safety assessment by age','https://www.nimh.nih.gov/research/research-conducted-at-nimh/asq-toolkit-materials'],
 ['NICE · Self-harm and safety planning','https://www.nice.org.uk/guidance/ng225/chapter/Recommendations'],
 ['WHO · First support after violence','https://www.who.int/publications/i/item/WHO-RHR-14.26'],
 ['WHO · Psychological first aid','https://www.who.int/publications/i/item/9789241548205'],
 ['NICE · Autism in young people','https://www.nice.org.uk/guidance/cg170/chapter/Recommendations'],
 ['NICE · Autism in adults','https://www.nice.org.uk/guidance/cg142/chapter/Recommendations'],
 ['NICE · ADHD across ages','https://www.nice.org.uk/guidance/ng87/chapter/Recommendations'],
 ['APA · DSM-5-TR assessment resources','https://www.psychiatry.org/psychiatrists/practice/dsm/educational-resources/assessment-measures/'],
 ['WHO · ICD-11 clinical descriptions','https://www.who.int/publications/i/item/9789240077263']];
function node(p,tag,text,cls){const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=text||'';p.append(n);return n}
function fold(p,label){const d=node(p,'details',null,'sessionFold');node(d,'summary',label);return d}
function row(p,title,body,question){const r=node(p,'div',null,'sessionRow');node(r,'strong',title);if(body)node(r,'p',body);if(question)node(r,'blockquote',question);return r}
function sources(p,from=0,to=refs.length){const d=fold(p,'Professional references');for(const [name,url] of refs.slice(from,to)){const a=node(d,'a',name+' ↗');a.href=url;a.rel='noreferrer'}}
function infer(text,settings={}){
 const s=text.toLowerCase().replace(/[–‑—]/g,'-').replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen)(?=[ -]+years?[ -]+old)/g,v=>String('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen'.split(' ').indexOf(v)));
 const ages=[...s.matchAll(/\b(\d{1,3})[ -]*(?:years?[ -]*old|yrs?[ -]*old|y\/?o|yo|yrs?\b|years?\b)|\b(?:aged?|client is|i am|i.m)\s*[:=-]?\s*(\d{1,3})\b(?!\s*(?:days?|months?|weeks?|hours?|times?))/gi)].filter(m=>!/(?:for|since|last|past|when i was)\s+$/i.test(s.slice(0,m.index))&&!/^\s*(?:ago|later|of\s+(?:symptoms|marriage))/.test(s.slice(m.index+m[0].length))).map(m=>Number(m[1]||m[2])).filter(a=>a<121);
 const unique=[...new Set(ages)],n=unique.length===1?unique[0]:undefined;
 const ambiguous=unique.length>1||/\b(?:my|their|his|her) (?:son|daughter|child|brother|sister|friend|father|mother)\b/.test(s)&&unique.length>0;
 const b=settings.age||(ambiguous?0:n!==undefined?(n<6?1:n<12?2:n<18?3:n<65?4:5):/\b(toddler|preschooler|infant)\b/.test(s)?1:/\b(teenager|teen|adolescent)\b/.test(s)?3:/\b(child|kid|schoolboy|schoolgirl)\b/.test(s)?2:/\b(older adult|elderly)\b/.test(s)?5:/\badult\b/.test(s)?4:0);
 const asd=nonNegated('(?:asd|autism|autistic)\\b',s),adhd=nonNegated('adhd\\b',s);
 const support=settings.support||(asd&&adhd?3:asd?1:adhd?2:/dyslex|learning dis|communication difficult|nonverbal|non-speaking/.test(s)?4:/brain injury|dementia|neurolog|memory loss|parkinson|stroke\b/.test(s)?5:0);
 const crisis=settings.mode===2||safetyTopics(text).length>0||/\b(?:sudden(?:ly)? (?:confusion|confused|weakness|unable to speak)|new slurred speech|in crisis|unsafe now|can.t go on|want to disappear forever)\b/i.test(text);
 return {b,support,crisis,unclear:ambiguous&&!settings.age,young:b===1||b===2,minor:b>0&&b<4,many:settings.mode===1||/several|multiple|too many|overwhelmed|conflicts|all at once|don.t know where to start/i.test(text),text}
}
const base=[
 ['Where would you like to start?','Choose one concern','Name or point to one concern. Ask what would make today useful.'],
 ['Can you show me with a toy or a picture?','Play and observe','For a baby or toddler, ask a safe caregiver to show a familiar routine. Notice cues to pause. For a child who wants to play, let them choose a toy and lead. Avoid interpreting the play as proof.'],
 ['Would you like to draw it, tell me, or point?','Draw one moment','Draw three boxes for before, during and after. Let the child add a face or colour to one box. Ask what might help there.'],
 ['What would you like me to understand before we talk about solutions?','A private choice map','Explain what can stay private and when you must involve help. Invite them to write or say one thing they want to change and choose who, if anyone, to involve.'],
 ['Which part is getting in the way of your day most?','One manageable step','Choose one recent moment. Map what happened and what followed. Agree on one change the person wants to try.'],
 ['Which part of your usual day would you most like to make easier?','Daily routine map','Check hearing, vision, fatigue and preferred pace. Map one routine in large print or aloud. Ask permission before including someone else.']
];
function adapt(c){
 const {b,support:k,text}=c;let [reply,name,activity]=base[b];
 const kid=c.young,teen=b===3;
 if(b===2&&/school|exam|homework|class|bully/i.test(text)){reply='Can you show me one part of your school day that feels hard?';name='School-day map';activity='Draw arrival, class and break time. Let the child mark one hard moment and one safe person. Ask what that person could do to help.'}
 else if(b===2&&/angry|anger|fight|shout/i.test(text)){reply='What did you notice just before things got loud?';name='Feelings traffic light';activity='Let the child choose a colour for “okay”, “getting upset” and “need help”. Practise one way to ask a safe adult for a break.'}
 else if(b===2&&/worr|anxi|scared|fear/i.test(text)){reply='If the worry had a shape, what might it look like?';name='Draw the worry';activity='Offer a drawing or words. Ask when the worry gets bigger and who helps it feel smaller. Let the child choose a helpful next step.'}
 if(k===1||k===3){
 reply=kid?'Would you like to point, draw, or use words?':teen?'Would you prefer to type, talk, or take a quiet minute?':'What would make this space or conversation easier for you?';
 name='A visual plan';activity=kid?'Show two cards for “now” and “next”. Let them choose a familiar activity and a break signal. Practise using that signal once.':'Map one demanding place or routine. Invite them to mark a sensory difficulty and choose one change, such as quieter seating or a written plan. Rehearse asking for it.';
 activity+=' Accept their usual way of communicating. Allow extra time and avoid requiring eye contact.';
 }
 if(k===2||k===3){
 if(k===2){name='One step at a time';reply=kid?'Can you show me the first little bit we could try?':teen?'Where do you lose track when you try to start?':'Which part of getting started takes the most effort?'}
 else name+=' + one small step';
 activity=(k===3?activity+' ':'')+(kid?'Pick one familiar task. Draw the first step, try it together, then offer a movement break. Ask a safe caregiver to repeat the same cue at home.':teen?'Choose one assignment or everyday task. Write the first action, pick a reminder and try a brief work period with a break. Let them adjust the timing.':'Choose one routine. Write down just the first action, choose a visible reminder, and rehearse restarting after an interruption. Review what helped.');
 }
 if(k===4){name='Show, choose, check';reply=kid?'Can you point to what you want me to know?':'How would you like to share your answer?';activity=kid?'Offer two picture choices plus “something else”. Let the child point or use a communication device. Check your understanding without testing them.':'Use plain words, audio, drawing or a communication device. Share one idea, then invite correction using their chosen format.'}
 if(k===5){name='A reminder for one routine';reply=kid?'Can you show me what helps you remember the next bit?':'Which part of the routine would you like support with?';activity=kid?'Choose a familiar routine with the child and a safe caregiver. Arrange picture cues in order and pause when tired.':'With permission, create one written or spoken reminder for a familiar routine. Check fatigue and whether the cue is easy to use. Seek medical review for new or worsening changes.'}
 if(b===1){activity=base[1][2]+(k>0&&k<6?' For children ready for a choice, adapt this with a safe caregiver. '+activity:'');reply='What helps your child feel settled or show they need a pause?'}
 return {reply,name,activity}
}
function crisis(p,c){
 const box=node(p,'div',null,'sessionPlan urgent');box.setAttribute('role','region');box.setAttribute('aria-label','Immediate safety');
 
 node(box,'h3','Pause and check immediate safety');
 node(box,'p','If danger is immediate, there is a recent overdose or serious injury, or sudden confusion or weakness, arrange emergency help now. Follow local procedures. Stay connected if safe. Do not delay care for an exercise.');
 const flow=p.id==='safetyMessage'?fold(box,'Suggested Session Flow · Safety first'):box;
 if(flow!==box)flow.open=true;
 row(flow,'1 · Make it safe to speak','Check privacy, especially if someone may be monitoring them. Explain when you need to involve help. If remote, confirm their location and how to reconnect. Ask one question at a time.',c.b===1?'Ask a safe adult “What has changed for the child today?”':c.young?'Who feels safe to have with you?':'What feels most urgent right now?');
 row(flow,'2 · Ask clearly and calmly','When suicide is a concern, ask directly. Check current thoughts, intent, plans, access to means and recent actions. Ask about danger from or to others when relevant. No wording guarantees comfort.',c.b===1?'Ask a safe caregiver “What have you seen or heard that concerned you?”':'“Are you thinking about suicide right now?” Then pause. “What has helped you get through the last few minutes?”');
 node(flow,'p','Current suicidal thoughts need urgent qualified assessment. Do not leave the person alone while arranging help when safe. If violence is possible, avoid joint discussion with the person who may be harming them.');
 if(c.minor||!c.b)node(flow,'p','For children, involve a safe adult and follow child protection procedures. Avoid leading questions or repeatedly asking for details. For a child under eight with suspected suicide risk, seek a full specialist assessment instead of relying on screening.');
 const questions=fold(flow,'More ways to ask gently');
 row(questions,'When several things are happening','Ask one question and allow silence.',c.young?'Which bit feels hardest to show me?':'Which part feels hardest to get through in the next hour?');
 row(questions,'When someone may be hurting them','Check that speaking is safe. Avoid blame, confrontation or pressing for a detailed account.',c.young?'What would help you feel safer here?':'What worries you about going back, and what support would feel safe?');
 row(questions,'When there may be harm to someone else','Ask directly about current intent and anyone in immediate danger. Follow safeguarding and emergency procedures.', 'What is happening just before you feel you might hurt someone?');
 row(questions,'When words are hard','Offer the person’s usual communication aid, a written response or time to pause. Verify what a gesture means.','How would you like to tell me what you need?');
 row(flow,'3 · Prioritise immediate help','Pause routine work. Arrange the appropriate urgent assessment or safeguarding response. Check who can safely stay with the person while help is arranged.');
 row(flow,'4 · Offer a brief pause while support is arranged','Only with permission, reduce noise and invite them to notice one steady object. Allow pointing or silence. Stop if it feels worse. Keep the safety response moving.',c.young?'Can you point to one colour nearby, or would you like quiet?':'Would it help to look around together, or would you prefer some quiet?');
 row(flow,'5 · Agree who will help next','Confirm a safe person, urgent care contact, safer surroundings and a specific follow-up. Check that the next person has taken over. Record actions in your approved system.',c.young?'Who can you go to if it feels scary again?':'If things become harder again, how will you reach someone safe?');
 sources(box,0,4)
}
function plan(p,c){
 if(c.crisis)return crisis(p,c);
 const box=node(p,'div',null,'sessionPlan');
 node(box,'h3',c.many?'Several concerns · where to start':'A possible session outline');
 node(box,'small',(c.b?bands[c.b]:'Age unconfirmed')+(c.support?' · '+supports[c.support]:'')+' · Check this with the person.');
 if(c.unclear){node(box,'p','More than one person or age may be mentioned. Select the client’s age above before choosing an activity.');return}
 row(box,'1 · Check what cannot wait','Check safety, privacy and urgent practical needs first. If there is concern, choose “Safety or crisis now” above.',c.young?'Is there anything making you feel unsafe today?':'What needs attention before we go any further?');
 row(box,'2 · Choose one focus',c.young?'Draw or point to one concern at a time. Let the child choose what to start with.':'List the concerns in their words. Separate urgent needs, one focus for today and things to return to. Ask what would change most if one thing eased.',c.b===1?'Ask the caregiver “What is hardest in your day together?”':c.young?'Which one would you like to show me first?':'Which would make the biggest difference to your day if we started there?');
 if(c.many&&!c.fixed)sorter(box,c);
 if(c.focus)row(box,'Agreed focus',c.focus,c.later?'Shall we come back to '+c.later+' next time?':'');
 const a=adapt(c);
 row(box,'3 · '+a.name,a.activity,a.reply);
 row(box,'4 · Check and close','Stop or change course if uncomfortable. Agree who will do what and when to check back. Return to the other concerns together.',c.young?'What should we keep or change next time?':'What felt useful, and what should we come back to?');
 if(c.support&&c.support<6)sources(box,4,7)
}
function sorter(box,c){
 const group=node(box,'div',null,'sortConcerns');node(group,'strong','Sort the concerns together');
 node(group,'p','Choose the first issue with the client. Leave a reminder for what you will revisit. Use fictional examples only.');
 const result=node(group,'div',null,'focusResult');
 const inputs=['Needs attention before we finish','One focus we agree on','Come back to next time'].map(title=>{
 const l=node(group,'label',title),f=node(l,'input');f.type='text';f.maxLength=180;f.autocomplete='off';return f});
 group.append(result);
 for(const field of inputs)field.oninput=()=>{
 const [now,focus,later]=inputs.map(f=>f.value.trim());result.replaceChildren();
 const pause=!c.fixed&&infer([now,focus,later].join('. ')).crisis;
 for(let next=group.nextElementSibling;next;next=next.nextElementSibling)next.hidden=pause;
 if(pause){crisis(result,c);return}
 if(c.fixed&&infer([now,focus,later].join('. ')).crisis)return;
 if(now)node(result,'p','First check whether “'+now+'” needs urgent help or practical support today.');
 if(focus)node(result,'blockquote','“Can we start with '+focus+(later?' and come back to '+later:'')+'?”');
 };
 }
function review(p,c){
 const box=fold(p,'Diagnosis and referral · what to check');
 node(box,'p','A clinician can record an existing diagnosis or a question for assessment. Atlas cannot establish a diagnosis or assign a code. Urgency depends on current safety and medical needs.');
 row(box,'Start with the person',c.minor?'Check developmental milestones, play, language, learning and what has changed at home and school. Hear the child directly in a way they can use. Seek safe caregiver and teacher input with appropriate permission.':c.b===5?'Compare with their usual independence. Check hearing, vision, sleep, medicines and recent illness. Sudden confusion needs urgent medical assessment.':'Ask about onset, duration, distress, daily functioning, sleep, health, medicines and changes across settings. Check age and developmental history.');
 row(box,'Consider other explanations','Compare the pattern over time with their usual abilities and circumstances. Ask about stress, safety, grief, language, sensory needs and physical health. What evidence would change your view?');
 if([1,2,3].includes(c.support))row(box,'For a specialist assessment','For autism, explore communication, routines, interests and sensory experiences across development. For ADHD, explore attention, activity and impulse control since childhood across settings. These patterns may overlap. Seek a qualified assessment before applying a label.');
 row(box,'Reference check','Use the clinician’s own evaluation and the current manual required by your service. Keep reported diagnoses, unconfirmed possibilities and missing information separate.');
 const manuals=fold(box,'Open DSM-5-TR and ICD-11 resources');
 for(const [name,url] of refs.slice(7)){const a=node(manuals,'a',name+' ↗');a.href=url;a.rel='noreferrer'}
 return box
}
function controls(p,settings,change){
 const box=node(p,'div',null,'sessionSettings');
 for(const [key,label,items] of [['age','Client age',bands],['support','Support to explore',supports],['mode','Where to start',modes]]){
 const l=node(box,'label',label),s=node(l,'select');s.id='session-'+key;
 items.forEach((t,i)=>s.add(new Option(t,i)));s.value=settings[key]||0;
 s.onchange=()=>{settings[key]=s.selectedIndex;change()};
 }
 node(box,'small','Age and support suggestions use words in the description. Choose a group to correct them. Match the activity to ability and preference.');
 return box
}
function response(text,goal,c){
 const r=reflectLine(text,goal);
 if(c.crisis||r.risks.length)return r;
 if(c.unclear)return {...r,reply:'Who are we talking about, and what would you like me to understand about them?',reason:'Confirm the client’s age and whose experience this is.',topic:'Check the speaker'};
 if(r.tip)return r;
 if(c.minor||c.b===5||c.support&&c.support<6){
 const a=adapt(c);
 return {...r,topic:a.name,reply:a.reply,reason:c.b===1?'This opening is for a safe caregiver. Observe how the child communicates.':'Start with their preferred way of communicating. Offer the activity only if they want to try it.',other:[]}
 }
 return r
}
window.sessionGuide={infer,plan,crisis,review,controls,response,adapt,sources,sorter};
})();
