// Original practitioner examples based on the cited skills. The examples are fictional.
(() => {
  const manual = 'https://www.guilford.com/add/linehan6_old/lin-c-handouts.pdf?t=1';
  const refs = {
    general: ['Linehan · DBT general skills handouts 6–8', manual],
    wise: ['Linehan · DBT mindfulness handout 3', manual],
    regulation: ['Linehan · DBT emotion regulation handouts', manual],
    tolerance: ['Linehan · DBT distress tolerance handouts', manual],
    interpersonal: ['Linehan · DBT interpersonal effectiveness handouts', manual],
    recovery: ['Linehan · DBT distress tolerance handouts 17–21', manual],
    diary: ['US Department of Veterans Affairs · DBT diary card and training resources', 'https://www.mirecc.va.gov/visn19/cpg/recs/9/'],
    stop: ['Texas Juvenile Justice Department · STOP', 'https://www.tjjd.texas.gov/wp-content/uploads/2025/07/DBT_STOP.pdf'],
    dear: ['Texas Juvenile Justice Department · DEAR MAN', 'https://www.tjjd.texas.gov/wp-content/uploads/2025/07/DBT_DEAR-MAN.pdf'],
    schema: ['VA STAIR · Interpersonal schemas worksheet II', 'https://www.mirecc.va.gov/MIRECC/visn5/EBT/STAIR/Session-6-Interpersonal-Schemas-Worksheet-II-508.pdf'],
    map: ['VA and NCTSN · Skills for Psychological Recovery, rebuilding social connections', 'https://www.ptsd.va.gov/disaster_events/for_providers/SPR/docs/SPR_Manual.pdf']
  };
  const rows = [
    ['Behavioural','Behaviour analysis','general','Behaviour chain analysis','Reconstruct how a particular action unfolded.','Choose one recent, observable action and identify the triggering event.','Trace vulnerabilities, thoughts, sensations, impulses and actions in sequence.','Record immediate and later consequences and mark one link where change was possible.','What happened in the few seconds before you pressed send?','The client identifies a specific point where they could intervene.','A missed meal and an abrupt message preceded a clenched jaw, a sharp reply and a longer argument.'],
    ['Behavioural','Behaviour analysis','general','Solution analysis','Rehearse a replacement response at one link in a behaviour chain.','Start with a completed chain and circle a changeable link.','Choose an available skill that could meet the same need more effectively.','Replay that moment together, adding the skill and a cue for practising it.','At which point could you realistically try another response?','The client demonstrates the replacement at the identified cue.','When her shoulders tense, Mira puts her phone down and asks for ten minutes.'],
    ['Behavioural','Behaviour analysis','general','Missing-links analysis','Discover what interfered with an intended action.','Agree on the specific action that did not happen.','Ask whether the person knew what to do, wanted to do it and remembered at the relevant time.','Identify the actual obstacle and rehearse one adjustment matched to it.','When did the plan first slip out of reach?','The adjustment targets the obstacle the client identified.','Ravi remembered his worksheet only on the bus, so he placed a copy in his bag.'],
    ['Behavioural','Behaviour analysis','diary','DBT diary card','Track agreed targets and skills between sessions.','Agree on a small set of feelings, urges, behaviours and skills to record.','Use consistent ratings and complete a brief daily entry at a workable time.','Review one pattern together and choose an episode to examine in detail.','Which day would help us understand what you needed?','The client can connect a particular skill attempt to a particular situation.','A diary card shows two evenings of intense irritation and one evening when a pause was possible.'],
    ['Cognitive','DBT decision skills','wise','Wise mind decision','Bring emotional information and practical facts into one decision.','Name what your feelings are telling you about the choice.','Identify the practical facts, constraints and likely consequences.','Pause and put a response that respects both into your own words.','Which choice takes both the hurt and your longer-term aim seriously?','The client can explain which feeling and which fact guided the choice.','Arun wants to be heard and has an exam tomorrow. He arranges a conversation for the following afternoon.'],
    ['Cognitive','DBT decision skills','interpersonal','Dialectical synthesis','Look for truths within seemingly opposite positions.','Write the two positions as each person would recognise them.','Identify one accurate or understandable element in each.','Try a statement and a concrete next step that accommodate both truths.','What could be true alongside what you already know?','Each position is recognisable in the combined statement.','A parent wants a check-in and a young adult wants privacy. They agree on one arrival message.'],
    ['Grounding','Distress tolerance','stop','STOP skill','Interrupt an automatic reaction long enough to choose the next move.','On noticing an urge, pause the movement or words if it is safe to do so.','Take a small step back and notice what is happening inside and around you.','Choose one response that serves your aim in this moment.','If you paused here, what would you want to happen next?','The client practises a pause between the cue and the response.','A student takes their thumb off Send, reads the message again and waits until after class to answer.'],
    ['Cognitive','Distress tolerance','tolerance','Urge pros and cons','Compare acting on a strong urge with letting the urge pass.','Choose one familiar, manageable urge and name the action it invites.','Make four boxes for benefits and costs of following the urge and of resisting it.','Mark immediate and delayed effects and keep one personally meaningful reminder.','What would tomorrow’s version of you add to these boxes?','The client identifies one immediate payoff and one longer-term consequence.','Sending a sarcastic reply promises quick relief, while waiting leaves room to ask for clarification.'],
    ['Grounding','Distress tolerance','tolerance','ACCEPTS distraction','Choose a brief attention-shifting activity while a distressing situation cannot yet be addressed.','Check whether the situation needs immediate protective action.','For a manageable wait, select a safe activity such as a word puzzle or helping with a small task.','Set a return point and revisit the concern when the pause ends.','What would hold your attention until it is time to act?','The client names a suitable activity and when they will return to the issue.','While waiting for an agreed conversation, Asha sorts a shelf and returns at seven.'],
    ['Grounding','Distress tolerance','tolerance','IMPROVE the moment','Use a personally meaningful cue to get through a difficult interval.','Choose a tolerable part of IMPROVE, such as encouragement, imagery, meaning or a short rest.','Practise it for a bounded interval and redirect attention to this one moment.','Decide what support or practical action you need next.','What encouragement would sound believable during this wait?','The client can repeat the chosen cue and identify their next action.','Before a difficult meeting, Dev repeats a coach’s phrase and focuses on getting through the first greeting.'],
    ['Grounding','Distress tolerance','tolerance','Sensory self-soothing','Use a pleasant, accessible sensation as a source of comfort.','Identify a sound, texture, sight, scent or taste that feels personally comforting.','Try a small amount and give the sensation your attention.','Stop or switch if it is uncomfortable and note what you might use again.','Which sensation would feel gentle today?','The client identifies one tolerable sensory option or decides to use another approach.','A client wraps their hands around a warm mug and chooses its warmth over a scented product they dislike.'],
    ['Emotional','Reality acceptance','tolerance','Radical acceptance','Acknowledge a fact that has already happened while preserving choices about what comes next.','Select a manageable, established fact.','Describe it plainly and notice moments of mentally fighting its existence.','Consider what support, protection or action becomes possible from here.','Given that this has happened, what do you need now?','The client states the fact in their own words and names an available response.','The deadline passed yesterday. Priya asks which options remain for late submission.'],
    ['Emotional','Reality acceptance','tolerance','Turning the mind','Practise renewing the decision to accept an established reality.','Identify your recurring cue for fighting a fact you cannot undo.','At that cue, consciously renew your intention to acknowledge what happened.','Repeat the choice when resistance returns and reconnect with the present task.','What thought could remind you to turn toward the facts again?','The client spots a recurrence of resistance and rehearses renewing their choice.','Each time “They should never have cancelled” returns, Sam acknowledges the cancellation and returns to making another plan.'],
    ['Behavioural','Reality acceptance','tolerance','Willingness practice','Try the next effective action when resistance has become the main obstacle.','Notice the moment you dig in or want to abandon a safe, chosen task.','Identify what this situation actually calls for and where your boundaries lie.','Try one small willing action and review its effect on the task.','What small part are you willing to do right now?','The client can demonstrate the agreed next move.','After avoiding feedback, a learner opens the comments and reads one sentence with the counsellor.'],
    ['Grounding','Reality acceptance','tolerance','Half-smile practice','Experiment with a relaxed facial posture during mild frustration.','Notice tension in your brow, cheeks and jaw.','If comfortable, soften your face and allow a barely perceptible smile.','Release the posture and compare sensations without aiming for happiness.','What did you notice when you softened your face?','The client describes the sensation or chooses to skip the posture.','Waiting for a slow lift, Leela unclenches her jaw and notices where tension remains.'],
    ['Grounding','Reality acceptance','tolerance','Willing hands','Explore an open-hand posture as a cue for willingness.','Rest your arms in a comfortable position and notice any gripping.','If accessible, release your fingers and let your palms face upward.','Notice the posture briefly, then choose how to respond.','Does opening your hands change how ready you feel to listen?','The client notices the posture and states whether it is useful for them.','During a disagreement, a client uncurls their fingers before listening to the next sentence.'],
    ['Emotional','Emotion regulation','regulation','Opposite action','Try a safe opposite response when an emotional urge conflicts with the facts or your goal.','Name the emotion, its urge and whether the situation is genuinely unsafe.','When the urge is ineffective, choose a safe, specific action in the opposite direction.','Carry it out with matching voice and posture and review what happened.','If you did the opposite of the urge here, what would we see?','The client distinguishes a situation for protection from one for opposite action.','Wanting to hide after a small mistake in a friendly class, Nila stays and asks one question.'],
    ['Emotional','Emotion regulation','regulation','Emotion sequence mapping','Map the components of one emotional episode to identify a useful intervention point.','Start with an ordinary prompting event and note any earlier vulnerability.','Map its meaning, bodily changes, urge and outward expression in sequence.','Describe the after-effects and circle a component you can influence.','What did your body do before anyone else could tell?','The map distinguishes the emotion, the impulse and the action actually taken.','An unanswered text prompted a fear of rejection, a tight chest, an urge to call and repeated checking.'],
    ['Behavioural','Emotion regulation','regulation','Building mastery','Practise a manageable challenge and track progress in competence.','Choose a skill that would matter to you and set a reachable challenge.','Try it deliberately and note exactly what you managed.','Adjust the next practice so it adds a small, manageable challenge.','What would count as getting a little more capable?','The client records observable progress on a chosen skill.','A new commuter first identifies the right platform, then practises a short journey with support.'],
    ['Emotional','Emotion regulation','regulation','Cope ahead rehearsal','Mentally practise using a skill during an upcoming difficult moment.','Describe a likely, manageable situation and the reaction you expect.','Choose a specific response and imagine carrying it out from your own point of view.','Rehearse responding to one likely obstacle, then return attention to the room.','If your first sentence catches in your throat, what could you try?','The client can rehearse both the initial skill and a fallback.','Before a review meeting, a worker imagines asking for an example and requesting a minute to think.'],
    ['Behavioural','Emotion regulation','regulation','PLEASE vulnerability check','Review physical factors that may make emotions harder to manage.','Review sleep, regular nourishment, movement, illness and substance effects without judgement.','Choose one feasible support consistent with personal needs and any existing medical plan.','Agree when to try it and what changes in vulnerability to observe.','What bodily need was easiest to miss on that difficult day?','The client identifies a realistic support and a time to review it.','A student notices irritability after missed lunches and arranges a break between two classes.'],
    ['Relational','Interpersonal effectiveness','dear','DEAR MAN request','Make a clear request and prepare to negotiate.','Describe what happened, say how it affects you and state a specific request.','Explain a realistic benefit and rehearse delivering the request clearly.','Return to the topic if it drifts and discuss alternatives that respect both people.','What exactly would you like the other person to do differently?','A listener can repeat back the request accurately.','“When calls come during class I lose my place. Could we talk after four? I can give you my full attention then.”'],
    ['Relational','Interpersonal effectiveness','interpersonal','GIVE relationship skill','Practise a considerate way to communicate during disagreement.','Begin gently and show curiosity about the other person’s experience.','Acknowledge what makes sense from their point of view.','Use a natural, approachable manner and invite a response.','Which part of their concern can you genuinely acknowledge?','The client can express interest while still naming their own position.','“You had already put time into that plan. I can see why a change is frustrating.”'],
    ['Relational','Interpersonal effectiveness','interpersonal','FAST self-respect skill','Protect personal integrity during a difficult exchange.','Identify what fairness to both people would require.','State your position honestly and separate necessary repair from automatic apologising.','Check that your proposed words fit your values and rehearse them.','Which sentence could you still stand behind tomorrow?','The client can state an honest limit and take responsibility for any actual harm.','“I’m sorry I answered late. I can help on Friday, and I can’t commit to Saturday.”'],
    ['Relational','Interpersonal effectiveness','interpersonal','Interpersonal priorities','Choose the main goal for a particular conversation.','Describe what outcome you want, how you want the relationship to feel and how you want to feel about yourself.','Rank those three aims for this interaction.','Adjust your opening sentence to reflect the priority and any firm limits.','If only one thing goes well, what matters most here?','The wording of the opening matches the selected priority.','Seeking clarity about a rota matters more today than appearing easygoing, so a worker asks for the dates directly.'],
    ['Relational','Interpersonal effectiveness','interpersonal','Request intensity check','Choose how firmly to ask or decline in an everyday interaction.','Describe the request, the relationship and each person’s rights and responsibilities.','Review practical ability, timing, urgency, reciprocity and likely consequences.','Rehearse a level of firmness that fits the situation and respects a refusal.','What makes a firmer request appropriate in this situation?','The client can give a reason for the intensity they choose.','A casual preference about lunch calls for flexibility, while a repeated scheduling error calls for a clear request.'],
    ['Relational','Interpersonal effectiveness','interpersonal','Contextual validation','Acknowledge why a feeling makes sense while attending to the impact of an action.','Listen for the feeling and the experience that gives it context.','Offer a tentative statement linking them and ask whether it fits.','Discuss responsibility or repair separately when someone was hurt.','Feeling dismissed seems painful. Is that close to what happened for you?','The client can correct the reflection and still discuss the consequences.','A counsellor recognises the hurt of being ignored and then explores the effect of shouting.'],
    ['Emotional','Interpersonal effectiveness','interpersonal','Recovering from invalidation','Sort useful feedback from dismissive messages and acknowledge your own experience.','Describe the words you heard and the emotion that followed.','Check whether any specific feedback is accurate and separate it from global judgements.','State what you recognise about your own experience and identify any needed support.','Which part of that feedback fits the facts, and which part misses your experience?','The client can distinguish a correctable detail from a judgement about their worth.','“I did miss one call. That does not tell the whole story about how much I care.”'],
    ['Behavioural','Learning new behaviours','interpersonal','Positive reinforcement','Make an agreed behaviour more likely by following it with a valued consequence.','Name an observable action the person wants to strengthen.','Identify a feasible, genuinely valued consequence and deliver it soon after the action.','Track whether the behaviour increases and change the consequence if needed.','What would make repeating this effort worthwhile for you?','Follow-up includes the frequency of the target action.','After completing a chosen practice task, a learner spends ten minutes on a favourite puzzle.'],
    ['Behavioural','Learning new behaviours','interpersonal','Behaviour shaping','Reinforce successive approximations to a personally chosen skill.','Describe the final behaviour and an achievable starting version.','Reinforce that version consistently until it becomes reliable.','Gradually reinforce closer approximations and reduce the step size if progress stalls.','What would a first recognisable version of this skill look like?','The client can perform the current approximation before the next is introduced.','Someone learning to speak up starts with one audible sentence and later practises asking a follow-up.'],
    ['Relational','Behaviour analysis','general','Repairing consequences','Choose a concrete repair that fits the impact of your action.','Name the specific consequence for yourself or another person.','If safe and welcomed, ask what form of repair would be useful.','Agree on a realistic action and follow through while respecting the other person’s boundaries.','What would actually address the effect of what happened?','The client describes the action taken and whether further repair was requested.','After returning a borrowed item damaged, Dev offers to replace it and checks the owner’s preference.'],
    ['Relational','Interpersonal effectiveness','interpersonal','Joining a conversation','Practise entering a low-stakes social exchange with attention to reciprocity.','Choose a safe setting with a shared activity or topic.','Observe whether people seem available and offer a brief relevant opener.','Notice the response, share the floor and step away politely if interest is low.','What could you say that connects with what is already happening?','The client rehearses an opener and can identify a cue to continue or leave.','At a book group, a reader asks what the others thought of the ending and pauses for their answer.'],
    ['Cognitive','Recovery skills','recovery','Clear mind review','Balance confidence in recovery with awareness of ongoing cues.','Name one recent success in changing an addictive behaviour.','Identify a cue that could still put that progress under pressure.','Make a specific plan to recognise the cue and use available support.','What would tell you that confidence is starting to become overconfidence?','The client identifies a live cue despite recent progress.','After weeks away from gambling, a client notices betting promotions during matches and plans to watch with a supportive friend.'],
    ['Behavioural','Recovery skills','recovery','Dialectical abstinence planning','Pair a chosen abstinence goal with a compassionate response plan for a lapse.','With the treatment team, specify a safe recovery goal and the supports it needs.','Plan how to interrupt a lapse and reconnect with support promptly.','Rehearse a first response that allows learning and renewed commitment.','If there were a slip, who could help you restart your plan?','The client has a clear prevention action and a separate lapse response.','For gambling recovery, a client sets a spending block and agrees whom to contact if a bet occurs.'],
    ['Behavioural','Recovery skills','recovery','Community reinforcement','Build everyday rewards and connections around a recovery goal.','Identify what the problem behaviour provides, such as companionship or excitement.','Choose a realistic recovery-supporting activity offering a similar reward.','Arrange access with a supportive person and review whether the activity feels rewarding.','Where else could you find that sense of belonging this week?','Review attendance and the reward the person actually experienced.','A person who misses the social side of betting joins a free local football group with a friend.'],
    ['Behavioural','Recovery skills','recovery','Alternate rebellion','Find a safe way to express independence when rebellion fuels a problem behaviour.','Ask what feels restrictive and what the urge promises.','Brainstorm personally meaningful, harmless ways to express individuality.','Choose one, try it and review whether it met the need.','How could you feel like yourself without putting your recovery at risk?','The client identifies an alternative that offers a genuine sense of agency.','Instead of returning to gambling to defy expectations, a client chooses a bold new style and organises an independent outing.'],
    ['Relational','Interpersonal patterns','schema','Interpersonal schema revision','Explore how an expectation shapes an interaction and try a more flexible response.','Describe a recent interaction, your expectations of the other person and what you did.','Identify another plausible expectation that fits this person and situation, considering safety.','Choose a response consistent with your goal and review what actually happens.','What did you expect from them, and how did that shape your next move?','The client distinguishes an expected response from an observed one.','Expecting criticism, a learner avoids asking for help. With a trusted tutor, they try one specific question.'],
    ['Relational','Social support','map','Social connections map','Make visible which kinds of support are accessible and where a gap remains.','Map trusted people, groups and services around the client.','Mark who offers practical help, company or emotional support and note any gaps.','Choose one feasible, welcome contact for the type of support the client wants.','Who could offer company, even if you would discuss the problem with someone else?','The client identifies a support, what to ask for and a realistic contact plan.','A student maps a roommate for a shared meal and a mentor for help discussing course demands.']
  ];
  // Each page reference opens the relevant handout in the publisher's PDF.
  const sequences = {
    'Half-smile practice': ['Distress tolerance handout 14',175,[
      'Release tension across your brow, cheeks and jaw, working downward.',
      'With your face relaxed, lift the corners of your mouth just enough to feel the change.',
      'Rest with a quiet facial expression. Ease out of the posture if it becomes uncomfortable.'
    ]],
    'Building mastery': ['Emotion regulation handout 19',141,[
      'Schedule a daily opportunity to practise something that matters to you.',
      'Choose a challenge you can reasonably complete today.',
      'Build difficulty gradually. Scale back if the task exceeds your present capacity.',
      'Once it becomes easy, choose a stretch that will build your skill further.'
    ]],
    'Interpersonal schema revision': ['VA STAIR · Session 6 worksheet II',null,[
      'Describe one interaction, including what happened and what you felt and thought about yourself.',
      'Record what you expected the other person to feel or think, then describe your own response.',
      'Express the familiar pattern in a sentence beginning “When … then …”.',
      'Name your goal in this situation. Explore another plausible reading of each person’s thoughts and feelings.',
      'Identify a response that fits this alternative and your goal. Write the revised “When … then …” pattern.'
    ]],
    'Social connections map': ['VA and NCTSN · Rebuilding healthy social connections',null,[
      'Map the people, groups and services you can reach in person or remotely. Include important connections you have lost touch with.',
      'Review the map together. Which connections feel helpful? Where would you like more support, or a different boundary?',
      'Make a concrete plan for a welcome contact. Choose whom to approach, how to reach them and what to ask or offer.'
    ]],
    'Behaviour chain analysis': ['General handout 7',18,[
      'Describe the action precisely enough that a listener could picture it.',
      'Identify the event that set this particular episode in motion.',
      'Look back for conditions that made the event harder to handle.',
      'Reconstruct what happened between the trigger and the action, one thought, sensation or movement at a time.',
      'Record immediate and later effects on yourself and other people.',
      'Choose an alternative skill for each link where a different response might help.',
      'Plan how to reduce a vulnerability before the situation happens again.',
      'Identify any harm that remains and plan a suitable repair.'
    ]],
    'Missing-links analysis': ['General handout 8',21,[
      'Did you know what was expected? If the plan was unclear, work out how to clarify it.',
      'If you knew the plan, did you want to do it? Explore what affected your willingness.',
      'If willing, did you remember at the relevant moment? If needed, arrange a cue.',
      'If you remembered, what interrupted action? Rehearse a response to that particular obstacle.'
    ]],
    'STOP skill': ['Distress tolerance handout 4',null,[
      'Pause before acting on the impulse.',
      'Give yourself space. Step back or take a brief break if it is safe.',
      'Notice the facts around you, your feelings and the urge in your body.',
      'Choose your next move with the situation and your goal in mind.'
    ]],
    'DEAR MAN request': ['Interpersonal effectiveness handout 5',null,[
      'Describe the event using details both people could observe.',
      'Say how the situation affects you.',
      'Make the request specific, or state the limit clearly.',
      'Explain a benefit of reaching agreement.',
      'Keep returning to your request if the conversation drifts.',
      'Use a steady voice and a posture that feels confident.',
      'Invite alternatives and decide what you can offer or accept.'
    ]],
    'GIVE relationship skill': ['Interpersonal effectiveness handout 6',60,[
      'Use a gentle opening and leave room for disagreement.',
      'Show interest by listening through the other person’s turn.',
      'Acknowledge a part of their experience that makes sense to you.',
      'Keep your manner approachable. Let your tone fit the person and the moment.'
    ]],
    'FAST self-respect skill': ['Interpersonal effectiveness handout 7',62,[
      'Consider what fairness requires for each person, including yourself.',
      'Reserve apologies for things you genuinely want to repair.',
      'Identify the value you want your response to express and stay with it.',
      'Speak honestly about your needs, limits and what happened.'
    ]],
    'Opposite action': ['Emotion regulation handout 10',null,[
      'Name the emotion you would like to change.',
      'Check how well the emotion, its strength and its duration fit the facts.',
      'Describe the action you feel pulled toward.',
      'Ask whether acting on this urge would be effective. Attend to actual danger first.',
      'When a change fits, identify a safe action that runs counter to the urge.',
      'Practise that response fully, including your expression, posture and words.',
      'Repeat as appropriate and notice whether the emotional response shifts.'
    ]],
    'Cope ahead rehearsal': ['Emotion regulation handout 19',141,[
      'Describe an upcoming situation and the feeling or urge you anticipate.',
      'Choose the skill you want to use and specify what you will do.',
      'Picture being there from your own point of view.',
      'Mentally practise the response, including how you might handle an unexpected difficulty.',
      'Finish the rehearsal with a brief period of relaxation.'
    ]],
    'Turning the mind': ['Distress tolerance handout 12',173,[
      'Notice a sign that you are struggling against a fact that has already happened.',
      'Privately choose to acknowledge the reality of that fact.',
      'Renew the choice each time you notice yourself struggling with it again.',
      'Identify a reminder that will help you notice the next time this happens.'
    ]],
    'Willingness practice': ['Distress tolerance handout 13',174,[
      'Notice resistance and give it a name.',
      'Acknowledge that resistance is present at this moment.',
      'Choose to turn toward a workable response.',
      'If comfortable, soften your face and let your hands open.',
      'If resistance persists, explore what feels threatened.'
    ]]
  };
  // Reference components and alternatives have no required practice order.
  const practiceNotes = {
    'Solution analysis': ['General handout 7a',20,'Review earlier links as well as the final impulse. Choose a response that was genuinely available at that point.'],
    'DBT diary card': ['US Department of Veterans Affairs · DBT diary card',null,'Include which skill you used and how effective it seemed. Bring the card to the next meeting so a specific day can guide discussion.'],
    'Wise mind decision': ['Mindfulness handout 3',null,'Give yourself a quiet moment to listen for an answer. Return to the question later if your response still feels rushed.'],
    'Dialectical synthesis': ['Interpersonal effectiveness handout 16',null,'Try replacing “either” with “both”. Invite each person to check whether the proposed wording actually includes their view.'],
    'Urge pros and cons': ['Distress tolerance handout 5',null,'Keep the completed comparison accessible. Read it early when the urge returns, while deciding what action to take.'],
    'ACCEPTS distraction': ['Distress tolerance handout 7',null,'The seven alternatives are activity, contributing, comparison, another emotion, temporarily setting the issue aside, absorbing thoughts, and a safe sensory experience. Pick one that fits this moment.'],
    'IMPROVE the moment': ['Distress tolerance handout 9',166,'The choices include imagery, personal meaning, prayer if relevant, relaxation, attending to one thing, a short break and encouragement. Choose whichever suits you.'],
    'Sensory self-soothing': ['Distress tolerance handout 8',null,'Prepare options for different settings. At home, a piece of music might fit. At work, a familiar texture may be more accessible.'],
    'Radical acceptance': ['Distress tolerance handout 11b',172,'Notice the feelings and body sensations that arise as you acknowledge the fact. Make room for grief and consider what you can still do.'],
    'Willing hands': ['Distress tolerance handout 14',175,'Choose a comfortable position. Standing, let open hands turn outward. Sitting or lying down, try resting your palms upward if accessible.'],
    'Emotion sequence mapping': ['Emotion regulation handout 5',null,'Review how the after-effects could trigger another cycle. For instance, replaying an argument may become the next prompting event.'],
    'PLEASE vulnerability check': ['Emotion regulation handout 20',142,'Review the five areas separately: physical health care, adequate food, mood-altering substance use, sleep and attainable movement. Choose one area with the client.'],
    'Interpersonal priorities': ['Interpersonal effectiveness handout 4',null,'Check for conflict between aims. For instance, getting a shift covered and preserving goodwill may require different wording.'],
    'Request intensity check': ['Interpersonal effectiveness handout 8',63,'Consider authority, self-respect, the type of relationship and the timing of the conversation. Check the fit with both the immediate goal and the longer-term relationship.'],
    'Contextual validation': ['Interpersonal effectiveness handout 18',null,'Offer language the speaker can correct. When their meaning is unclear, return to what you heard and ask again.'],
    'Recovering from invalidation': ['Interpersonal effectiveness handout 19',87,'When feedback contains a useful detail, decide what to change. For the parts that misrepresent you, describe your own experience and seek support if needed.'],
    'Positive reinforcement': ['Interpersonal effectiveness handout 20',90,'Observe what happens at the next opportunity. Something counts as a reinforcer only if the behaviour it follows becomes more likely.'],
    'Behaviour shaping': ['Interpersonal effectiveness handout 20',90,'Once the closer approximation is reliable, shift the reward to the next small improvement. Track progress toward the specific goal.'],
    'Repairing consequences': ['General handout 7a',20,'Check whether the repair addresses the actual impact. Replace or restore what you can and respect the other person’s choice about further contact.'],
    'Joining a conversation': ['Interpersonal effectiveness handout 11',70,'Look for an opening such as a pause or an open space in the group. Allow the other people to respond before adding another point.'],
    'Clear mind review': ['Distress tolerance handout 18',186,'Name a sign of becoming complacent and a sign of being pulled toward the behaviour. Agree on an early response for each.'],
    'Dialectical abstinence planning': ['Distress tolerance handout 17a',185,'Review the two plans separately with your treatment team: what supports abstinence today, and what will help you return to the plan promptly after a lapse?'],
    'Community reinforcement': ['Distress tolerance handout 19',188,'Look for people and places that make recovery-supporting activities easier to repeat. Review which rewards genuinely matter to the client.'],
    'Alternate rebellion': ['Distress tolerance handout 21',190,'Before trying an alternative, check its likely effect on the person’s goals. A harmless personal choice can express independence without disrupting recovery.']
  };
  window.techniques.push(...rows.map(([family,group,ref,name,summary,first,second,third,prompt,check,example]) => {
    const [source,url] = refs[ref];
    const entry = {name,family,group,summary,steps:[first,second,third],prompt,check,example,source,url};
    const sequence = sequences[name];
    if (sequence) {
      const [handout,page,steps] = sequence;
      entry.steps = steps;
      const texas = ['dear','stop','schema','map'].includes(ref);
      entry.sequenceSource = texas ? source : 'Linehan · ' + handout;
      entry.sequenceUrl = texas ? url : manual + (page ? '#page=' + page : '');
    }
    const practice = practiceNotes[name];
    if (practice) {
      const [handout,page,note] = practice;
      entry.steps.push(note);
      if (ref !== 'diary') {
        entry.source = 'Linehan · ' + handout;
        entry.url = manual + (page ? '#page=' + page : '');
      }
    }
    return entry;
  }));
})();
