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
  const questions=[
    ['“I told myself I’d fail as soon as I opened the exam paper.” You want to map the event, thought and feeling together.', ['Worry time','Thought record','Activity scheduling'],1,'A thought record starts with a specific event and the thought and feeling that followed.'],
    ['A client wants to say no when a colleague asks them to cover a shift. They would like to rehearse the exact words.', ['Assertive refusal','Importance ruler','Grounding object'],0,'Assertive refusal rehearses a brief limit in language the client would actually use.'],
    ['“Part of me wants to apply, and part of me likes the job I know.” You want to reflect the tension before discussing options.', ['Affirmation','Problem solving','Double-sided reflection'],2,'A double-sided reflection gives both reasons space and lets the client steer what happens next.'],
    ['A client says their energy changes through the day. You agree to look for patterns in ordinary activities over the week.', ['Activity monitoring','Values card sort','Cognitive defusion'],0,'Activity monitoring records what the person did and how they felt, so you can review patterns together.'],
    ['“Being dependable matters, but what does that look like on Monday?” You want to agree on a feasible action and a time.', ['Gentle breathing','Committed action','Thinking styles'],1,'Committed action translates a personally chosen value into something concrete the person can do.'],
    ['A client chooses to steady their attention by describing a familiar pen’s ridges and weight.', ['Compassionate letter','Thought record','Grounding object'],2,'A grounding object provides a concrete focus for sensory attention.'],
    ['After trying a mild exercise, the client says, “The feeling is somewhere between hurt and disappointment.” You explore which word fits.', ['Emotion labelling','Activity scheduling','Problem solving'],0,'Emotion labelling invites the client to choose, revise or reject words for their own experience.'],
    ['At the end of a conversation, you gather two themes and ask, “What have I missed?”', ['Evidence checking','Collaborative summary','Values by life area'],1,'A collaborative summary invites corrections before you agree together on what comes next.']
  ];
  const habitRows=[
    ['Start with the client’s words','Pick up one detail they offered and invite them to say more.','Open questions'],
    ['Check your understanding','Offer a tentative reflection and pause for correction.','Reflective listening'],
    ['Name a concrete effort','Describe a specific action the client took and leave room for their meaning.','Affirmation'],
    ['Ask what fits today','Offer a choice of anchors and ask which feels comfortable.','Feet on the floor'],
    ['Separate a fact from a guess','Ask what the person saw or heard before exploring possible explanations.','Evidence checking'],
    ['Define a manageable first step','Agree on a single action the client feels able to try.','Graded tasks'],
    ['Decide what to observe','Agree what would count as information, whatever the outcome.','Behavioural experiment'],
    ['Make space for corrections','Reflect the main points and invite changes before closing.','Collaborative summary']
  ];
  const familyRows=[
    ['Grounding','Return attention to the present','Choose an accessible point of contact, an ordinary object or a feature of the room. Check which anchor feels comfortable.','Grounding object'],
    ['Cognitive','Explore an interpretation','Start with the thought in the client’s words. Look together at what supports it, what complicates it and what else could fit.','Thought record'],
    ['Behavioural','Try something observable','Choose a manageable action or investigation. Agree what to notice and when to review it.','Behavioural experiment'],
    ['Emotional','Make sense of a feeling','Help the client name a manageable feeling, explore it at their own pace and decide how they would like to respond.','Emotion labelling'],
    ['Relational','Listen and communicate','Practise hearing someone’s meaning, offering a reflection or expressing a limit in everyday language.','Reflective listening'],
    ['Values','Clarify what matters','Explore qualities the person wants to bring to a situation and identify a small action they can choose.','Values by life area']
  ];
  function el(tag,txt,cls){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
  function button(label,fn,cls){const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);return b}
  function section(id,title,subtitle){const s=document.getElementById(id);if(!s)return;s.replaceChildren();s.classList.add('practice-section');s.append(el('h2',title),el('p',subtitle,'pr-intro'));return s}
  function guide(name){return button(name,()=>window.openAtlasGuide(name),'pr-link')}
  function heading(text){const h=el('h3',text);h.tabIndex=-1;return h}
  window.specialQuestions=questions;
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
  function habits(){
    const s=section('habits','Habits for the session','Choose a reminder to practise in your next conversation.');if(!s)return;
    const grid=el('div',undefined,'pr-cards');for(const [name,description,technique] of habitRows){
      const box=el('article'),label=el('label'),check=el('input');check.type='checkbox';label.append(check,document.createTextNode(name));box.append(label,el('p',description),guide(technique));grid.append(box)
    }
    const print=button('Print one-page checklist',()=>{document.body.classList.add('pr-print');window.print();document.body.classList.remove('pr-print')},'pr-print-button');s.append(grid,print)
  }
  function families(){
    const s=section('families','Six ways into a session','Each family groups techniques by a practical aim. Follow the client’s goals when choosing a starting point.');if(!s)return;
    const grid=el('div',undefined,'pr-cards');for(const [family,title,desc,name] of familyRows){
      const card=el('article');card.append(el('small',family),el('h3',title),el('p',desc),guide(name));grid.append(card)
    }s.append(grid)
  }
  window.initPractice=()=>{families();habits()}
})();
