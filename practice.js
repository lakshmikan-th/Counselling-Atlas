/* Practice activities draw on the linked guides. Inputs stay in memory. */
(() => {
  const activities = [
    { name:'Observation or inference?', guide:'Evidence checking', brief:'Read a moment from a group chat.', situation:'You send a message at noon. By 2 pm, nobody has replied. Which detail could you verify from the chat?', choices:[
      ['Nobody wants to talk.', 'That is one possible interpretation. The message history shows the time and the absence of a reply. It does not show anyone’s intention.'],
      ['Two hours passed without a reply.', 'Yes. The timestamps support this observation. You could now ask what other explanations fit.'],
      ['Everyone saw it.', 'You would need a read receipt for each person to know that. Try separating what you saw from what you inferred.']]},
    { name:'Find the gentler wording', guide:'Self-kindness', brief:'Try a response to a missed deadline.', situation:'“I missed the deadline. I always ruin things.” Try a kind, believable reply in your own words.', input:'One sentence you could actually believe', sample:'“I missed this deadline and I feel disappointed. I can ask what is still possible.” Read yours back. Which words acknowledge the difficulty? Which offer care?'},
    { name:'Describe an object', guide:'Grounding object', brief:'Explore texture, shape and weight.', situation:'Choose an ordinary object near you. Notice one feature someone else could recognise by touch. You can also describe what you see.', input:'A detail you noticed', sample:'Does your description include a feature such as a ridged edge, a cool surface or a curved shape? Set the object down and notice where your attention goes.'},
    { name:'Shrink the first step', guide:'Graded tasks', brief:'Make a difficult start easier to picture.', situation:'A student says, “I keep putting off the whole assignment.” Which starting point is easiest to observe and review?', choices:[
      ['Open the brief and underline the first question.', 'This has a visible stopping point. Ask whether it feels manageable today.'],
      ['Try to be productive.', 'What would “productive” look like in the next minute? Turn it into an action with a finish line.'],
      ['Finish the entire paper.', 'That is the eventual goal. Consider a smaller starting point and ask whether it feels achievable.']]},
    { name:'Listen for both sides', guide:'Double-sided reflection', brief:'Practise responding to ambivalence.', situation:'“I miss my team, but evenings at home help me recharge.” Write a reflection that holds both parts.', input:'Your reflection', sample:'“Being with the team matters to you, and quiet evenings give you time to recover.” Compare this with yours. Did both sides get a fair hearing?'},
    { name:'Make a prediction testable', guide:'Behavioural experiment', brief:'Choose what an observer could record.', situation:'A client predicts, “If I ask a question in class, everyone will judge me.” What could a small, agreed experiment record?', choices:[
      ['What classmates privately thought.', 'Private thoughts are hard to observe directly. Agree what a visible reaction would look like.'],
      ['Whether anxiety disappears.', 'Anxiety can be recorded, but the prediction concerns other people’s reactions. What could the client actually see or hear?'],
      ['Whether anyone laughs or makes a critical remark.', 'That outcome can be observed. Agree on a low-stakes situation and review what happened, including neutral responses.']]},
    { name:'Put a thought in a frame', guide:'Cognitive defusion', brief:'Read the same thought two ways.', situation:'Choose a mild everyday thought. Type it below, then try reading it with a short introduction.', input:'For example, I am behind', frame:true, sample:'Read the two versions slowly. Does either feel easier to observe? An unchanged response is useful information too.'},
    { name:'Turn a value into an action', guide:'Committed action', brief:'Give a value a place in the day.', situation:'Imagine that being a considerate friend matters to you. Which step could you choose and carry out yourself?', choices:[
      ['Be everyone’s favourite person.', 'Other people’s preferences are outside your control. Look for an action you personally can take.'],
      ['Send a friend a check-in after lunch.', 'This gives the value a time and a behaviour. Ask how to adapt it if the day changes.'],
      ['Feel close to everyone.', 'Closeness is a hoped-for experience. Which small act might express care today?']]},
    { name:'Leave room for an answer', guide:'Open questions', brief:'Experiment with a listening pause.', situation:'Imagine asking, “What was that moment like for you?” Give the other person five quiet seconds before preparing your next question.', pause:true, sample:'What did you notice during the pause? In a session, follow the client’s pace and pick up one detail from their response.'},
    { name:'Choose the follow-up', guide:'Importance ruler', brief:'Explore what gives a rating its meaning.', situation:'A client rates the importance of calling a friend as 4 out of 10. Which response invites their own reasons?', choices:[
      ['Why is it only four?', '“Only” can imply disappointment. Ask what makes this change matter to them at all.'],
      ['Can you agree to make it an eight?', 'The client decides how important the change feels. Explore the reasons behind the current rating.'],
      ['What makes it a four for you?', 'This leaves the meaning of the number with the client. Reflect what you hear before discussing next steps.']]}
  ];
  function el(tag,txt,cls){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
  function button(label,fn,cls){const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);return b}
  function section(id,title,subtitle){const s=document.getElementById(id);if(!s)return;s.replaceChildren();s.classList.add('practice-section');s.append(el('h2',title),el('p',subtitle,'pr-intro'));return s}
  window.specialExperiments=activities;
  window.runSpecial=(a,controls,feedback)=>{
    let timer;const drafts=new Map(),index=0;
    function finish(message){feedback.replaceChildren(el('p',message))}
      if(a.choices){for(const [label,message] of a.choices){const b=button(label,()=>{controls.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));finish(message)});controls.append(b)}}
      else if(a.input){
        const label=el('label',a.input),input=el('textarea');input.value=drafts.get(index)||'';input.rows=2;input.maxLength=500;label.append(input);const reveal=button(a.frame?'Read both versions':'Compare with an example',()=>{
          const value=input.value.trim();if(!value){input.focus();return}finish(a.sample);if(a.frame){const output=el('blockquote','“'+value+'”');output.append(el('br'),document.createTextNode('“I notice I’m thinking… '+value+'”'));output.setAttribute('translate','no');feedback.prepend(output)}
        });reveal.disabled=!input.value.trim();input.addEventListener('input',()=>{drafts.set(index,input.value);reveal.disabled=!input.value.trim();feedback.replaceChildren()});controls.append(label,reveal)
      }else{
        const b=button('Begin five-second pause',()=>{b.disabled=true;let left=5;b.textContent='Pausing · '+left;timer=setInterval(()=>{left--;if(!left){clearInterval(timer);b.disabled=false;b.textContent='Try the pause again';finish(a.sample)}else b.textContent='Pausing · '+left},1000)});controls.append(b)
      }
    return ()=>clearInterval(timer);
  };
  const spots=[
   ['A difficult Monday','I dread Monday mornings.','Start applying for new jobs this weekend.','Jumping to solutions','The counsellor chose a solution before learning what happens on Mondays.','What part of Monday feels hardest?'],
   ['After the argument','I went quiet.','Why? What did they do? Who else was there? Did you leave?','Asking too many questions','Four questions leave little room to choose what matters.','What was happening for you when you went quiet?'],
   ['The angry text','I was furious, so I shared their private message.','They deserved it. Anyone would have done that.','Endorsing a hurtful action','The feeling deserves attention. The impact of sharing the message also needs space.','You were very angry. What happened after you shared it?'],
   ['An overdue call','I don’t know how to call my tutor.','Give me the number. I’ll sort this out.','Taking over','The counsellor assumed the client wanted them to act. Check consent and what support is wanted.','Would you like help planning the call, or is something else getting in the way?'],
   ['A distracted afternoon','I’ve been losing focus since my shifts changed.','That confirms my first thought about ADHD.','Looking only for evidence that fits','The change in routine is important. One detail cannot establish a diagnosis.','How was your attention before the shift change?'],
   ['Moving home','I might move back home.','I regretted moving back. You’ll lose your independence.','Projecting personal experience','The counsellor’s own experience has replaced the client’s meaning.','What would moving home mean for you?'],
   ['A long pause','I don’t have the words yet.','Let me guess. You’re angry with your father.','Filling silence','A guess may steer the person before they are ready.','Take your time. We can sit quietly for a moment.'],
   ['Another worksheet','I just need someone to hear this.','Let’s start with the thought diary I printed.','Putting the exercise first','The planned activity takes priority over a clear request to listen.','I’ll put that aside. I’m here to listen.'],
   ['An uncomfortable moment','I felt embarrassed by what you said last week.','Let’s look at what went well this week.','Changing the subject','A possible break in trust goes unaddressed.','Thank you for telling me. What did I say that felt embarrassing?'],
   ['A disagreement at home','My partner and I disagree about spending.','You’re clearly the responsible one.','Taking sides too quickly','A judgement replaces curiosity. Check for control or danger separately and take disclosures seriously.','What happens when you disagree about money, and how safe do you feel speaking up?']
  ];
  const compareRows=[
   ['ADHD and anxiety','Losing focus, restlessness and missed tasks.','ADHD · Look for attention or impulse difficulties since childhood across settings.','Anxiety · Attention may be pulled towards a feared outcome or repeated worry.','What happens to your focus on quieter days? How was it at school and at home?','Both can occur together. Ask about sleep and learning. Seek assessment for persistent difficulties across daily life.','https://www.nimh.nih.gov/health/publications/attention-deficit-hyperactivity-disorder-what-you-need-to-know'],
   ['Grief and depression','Tears, withdrawal and changes in sleep or energy.','Grief · Feelings can come in waves linked to loss, alongside moments of connection.','Depression · Low mood or reduced enjoyment may spread across much of daily life.','When does the sadness feel strongest? What moments of interest or connection remain?','Grief has no single timetable. Consider cultural context and assess persistent distress, impairment or safety concerns.','https://www.psychiatry.org/patients-families/depression/what-is-depression/'],
   ['Autism and social anxiety','Avoiding groups or feeling exhausted after conversations.','Autism · Explore lifelong communication preferences, sensory experiences and routines.','Social anxiety · Explore fear of embarrassment or judgement before, during and after contact.','What is it like with familiar people in a quiet place? What makes groups tiring?','Both can coexist. Eye contact alone tells little. Offer communication options and consider developmental assessment when appropriate.','https://www.autismcentral.nhs.uk/guidance/friendships'],
   ['Panic attacks and ongoing anxiety','Body tension, fear, poor sleep and difficulty concentrating.','Panic · A sudden surge of fear may peak within minutes. Attacks can occur in many conditions.','Ongoing anxiety · Worry may move between several concerns and be hard to set aside.','How does it begin? What happens between the most intense moments?','One attack does not establish panic disorder. Seek urgent medical help for new severe chest pain, fainting or serious breathing difficulty.','https://www.nimh.nih.gov/health/publications/panic-disorder-when-fear-overwhelms'],
   ['Intrusive thoughts and suicidal intent','A person may describe frightening thoughts about their own death.','Unwanted thoughts · Ask whether the thoughts are unwelcome, frightening or followed by checking or avoidance.','Suicidal intent · Ask directly about wanting to die, intent, plans, access to means and recent actions.','Are you thinking about suicide right now? What do you feel you might do?','Never infer safety from distress or a label. Both can coexist. Current suicidal thoughts need urgent qualified assessment. For immediate danger, follow emergency procedures now.','https://www.nimh.nih.gov/research/research-conducted-at-nimh/asq-toolkit-materials/adult-outpatient/adult-outpatient-brief-suicide-safety-assessment-guide'],
   ['Strong emotional reactions and bipolar episodes','Irritability, impulsive choices or changes in energy.','Emotional reactions · Look at triggers, how feelings change and how the person returns to their usual state.','Bipolar episodes · Look for a distinct period of changed mood and energy, activity and need for sleep.','How long did the change last? How much did you sleep, and how tired were you?','Mood swings alone cannot identify bipolar disorder. Seek prompt specialist assessment for possible mania and urgent help for unsafe behaviour or psychosis.','https://www.nimh.nih.gov/health/publications/bipolar-disorder'],
   ['Avoidance and procrastination','A person keeps putting off something important.','Avoidance · Moving away from a feared experience may bring immediate relief.','Procrastination · Delaying a planned task can involve avoidance, competing demands or trouble starting.','What happens just before you put it off? What changes right afterwards?','These are overlapping behaviours. Check workload, accessibility and skills before assuming low motivation. Explore broader difficulties if daily life is affected.','https://www.cci.health.wa.gov.au/Resources/Looking-After-Yourself/Procrastination'],
   ['Perfectionism and OCD','Checking, repeating work or struggling to finish.','Perfectionism · Explore what meeting a demanding standard means for self-worth.','OCD · Explore intrusive thoughts, mental rituals and a need to repeat actions to ease distress or feel right.','What do you worry might happen if you stopped checking? Does anything have to feel just right?','High standards alone do not establish OCD. Seek specialist assessment for distressing, time-consuming rituals.','https://www.nimh.nih.gov/health/publications/obsessive-compulsive-disorder-when-unwanted-thoughts-or-repetitive-behaviors-take-over'],
   ['Burnout and depression','Exhaustion, difficulty concentrating and less enjoyment.','Burnout · Explore prolonged work stress, distance from the job and reduced effectiveness at work.','Depression · Ask whether low mood or loss of interest extends into relationships, rest and hobbies.','What feels different away from work? What still feels difficult on a day off?','Both can occur together. Check health, sleep and safety. Seek assessment for persistent loss of interest or impaired functioning.','https://www.who.int/standards/classifications/frequently-asked-questions/burn-out-an-occupational-phenomenon'],
   ['Attachment insecurity and personality patterns','Fear of rejection, mistrust or difficulty feeling secure in relationships.','Attachment concerns · Explore how closeness, separation and past experiences affect trust in specific relationships.','Personality assessment · A specialist looks at enduring patterns of self-image, relationships and functioning across contexts.','Where do you feel most secure? How has this changed over time and across relationships?','Do not label from a crisis or a single relationship. Check current safety, trauma, culture and development. Refer for persistent, widespread impairment.','https://www.who.int/publications/i/item/9789240077263']
  ];
  function practiceTools(id,title,description,rows,show){
   const root=section(id,title,description);if(!root)return;
   const pick=el('select');pick.setAttribute('aria-label',title);
   rows.forEach(([label],i)=>pick.add(new Option(label,String(i))));
   const card=el('article',undefined,'pr-panel');
   function paint(){card.replaceChildren();show(card,rows[pick.selectedIndex])}
   pick.onchange=paint;
   const next=button('Next example →',()=>{pick.selectedIndex=(pick.selectedIndex+1)%rows.length;paint();pick.focus()},'pr-next');
   root.append(pick,card,next);paint();
  }
  function item(parent,name,body){
   parent.append(el('strong',name),el('p',body))
  }
  window.initPractice=()=>{
   practiceTools('habits','Review a counsellor’s response','Read both lines. What might the counsellor have missed?',spots,(card,[,client,therapist,issue,why,repair])=>{
    item(card,'Client','“'+client+'”');item(card,'Counsellor','“'+therapist+'”');
    const label=el('label','What would you change?'),area=el('textarea');area.rows=2;area.placeholder='Optional · fictional practice only';label.append(area);
    const answer=el('div');answer.setAttribute('aria-live','polite');
    const reveal=button('Show the blind spot',()=>{reveal.hidden=true;item(answer,issue,why);item(answer,'One way to repair it','“'+repair+'”')},'pr-next');
    card.append(label,reveal,answer);
   });
   practiceTools('families','What might I be overlooking?','Compare overlapping signs. These are prompts for discussion, not diagnostic tests. Check safety first.',compareRows,(card,[,same,a,b,q,caution,url])=>{
    item(card,'What can look similar',same);item(card,'What to listen for',a);card.append(el('p',b));
    item(card,'What you could ask','“'+q+'”');item(card,'What to check before deciding',caution);
    for(const [name,href] of [['Clinical reference ↗',url],['Symptom guide','case.html#reviewHelp'],['Safety guidance','learning.html#safety']]){
     const link=el('a',name,'pr-link');link.href=href;card.append(link)
    }
   });
  };
})();
