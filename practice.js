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
   ['Attachment insecurity and personality patterns','Fear of rejection, mistrust or difficulty feeling secure in relationships.','Attachment concerns · Explore how closeness, separation and past experiences affect trust in specific relationships.','Personality assessment · A specialist looks at enduring patterns of self-image, relationships and functioning across contexts.','Where do you feel most secure? How has this changed over time and across relationships?','Do not label from a crisis or a single relationship. Check current safety, trauma, culture and development. Refer for persistent, widespread impairment.','https://www.who.int/publications/i/item/9789240077263'],
   ['Poor sleep and ADHD','Losing track of tasks or instructions.','Sleep · Ask how attention changes after restful nights.','ADHD · Explore the developmental history and difficulties across settings.','When did you first notice it? What happens after a good night?','Sleep difficulties and ADHD can coexist. Ask about both.','https://www.nimh.nih.gov/health/publications/attention-deficit-hyperactivity-disorder-what-you-need-to-know'],
   ['A panic attack and panic disorder','Sudden intense fear with body sensations.','Attack · Ask what was happening before the fear began.','Disorder · Explore repeated unexpected attacks and how worry about them changes everyday choices.','Between these episodes, what do you find yourself worrying about or avoiding?','New severe physical symptoms need medical assessment.','https://www.nimh.nih.gov/health/publications/panic-disorder-when-fear-overwhelms'],
   ['Insomnia and reduced need for sleep','Sleeping much less than usual.','Insomnia · The person wants more sleep and may feel exhausted.','Mood episode · Ask about unusually sustained energy and increased activity after little sleep.','After a short night, how do you feel and what do you do the next day?','One short night cannot establish a mood episode. Check medicines, substances and the wider pattern.','https://www.nimh.nih.gov/health/publications/bipolar-disorder']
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
   const note=section('habits','Therapist note','Plan one manageable next step together. This draft lasts until the page is reloaded.');
   if(note){
    const focus=el('label','What does the client want to work on next time?');
    focus.append(el('textarea'));note.append(focus);
    const plans=[
     ['Try together today', ['Choose together','Draw or describe one difficult moment.','Practise the opening line of a conversation.','Break a task into two small steps.']],
     ['Optional practice at home', ['Choose together','Notice one time the difficulty feels easier.','Try the agreed first step once.','Draw or write what helped.','Skip home practice this week.']]
    ];
    for(const [title,choices] of plans){
     const label=el('label',title),pick=el('select');
     choices.forEach(choice=>pick.add(new Option(choice,choice)));label.append(pick);note.append(label);
    }
    const follow=el('label','What did the client choose, and what will you ask about next time?');
    follow.append(el('textarea'));note.append(follow);
   }
   practiceTools('families','What might I be overlooking?','Compare overlapping signs. These are prompts for discussion, not diagnostic tests. Check safety first.',compareRows,(card,[,same,a,b,q,caution,url])=>{
    item(card,'What can look similar',same);item(card,'What to listen for',a);card.append(el('p',b));
    item(card,'What you could ask','“'+q+'”');item(card,'What to check before deciding',caution);
    for(const [name,href] of [['Clinical reference ↗',url],['Symptom guide','case.html#reviewHelp'],['Safety guidance','learning.html#safety']]){
     const link=el('a',name,'pr-link');link.href=href;card.append(link)
    }
   });
  };
})();
