// Original activities for collaborative exploration. Related guides provide clinical context.
(() => {
  const records = [];
  function add(family, title, minutes, prompt, steps, debrief, suggestions) {
    records.push({family,title,minutes,prompt,steps,debrief,
      suggestions:suggestions.map(([when,technique])=>({when,technique}))});
  }
  function ground(...args){add('Grounding',...args)}
  function feel(...args){add('Emotional',...args)}
  ground('A postcard from this room',4,'Describe this room to someone who has never seen it.',
    ['Choose one area that feels ordinary to look at.','Pick a point you could use as a starting place for the postcard.','Describe three details about its shapes, colours or light. You can draw them instead.','Give the area a short caption in your own words.','Look up again and add one detail you missed.'],
    ['What drew your attention first?','When might looking outward feel useful to you?'],
    [['If you want a short way to locate yourself in a busy space','Room orientation'],['If you would like to include other senses','5–4–3–2–1 grounding']]);
  ground('The sound map',5,'Make a little map of the sounds around you. If listening feels uncomfortable, try a visual activity instead.',
    ['Mark your position with a dot on paper or imagine it.','Choose any mark to stand for a sound, such as a circle or a small line.','Place two sounds around the dot according to where they seem to come from.','Mark which sound seems closer, if you can tell.','Choose which sound to listen to again, then return to the conversation.'],
    ['Which sounds could you choose to follow?','What was it like to shift your attention back?'],
    [['If following sound felt useful','Mindfulness of sounds'],['If you preferred a steady visual point','Room orientation']]);
  ground('Two objects, two textures',4,'Compare two everyday objects you are comfortable touching.',
    ['Choose two items within easy reach.','Set them next to each other so you can put either one down easily.','Handle them one at a time and find a different word for each texture.','Compare one other quality, such as weight or temperature.','Decide which you would prefer to keep nearby, or set both down.'],
    ['What helped you tell them apart?','Which qualities would you look for in a personal grounding object?'],
    [['If one object felt easy to return to','Grounding object'],['If you want to explore comfort through other senses','Sensory self-soothing']]);
  ground('Find the point of support',3,'Explore one place where a surface supports you.',
    ['Choose your back against a chair, your feet on a floor or your forearm on a table.','Settle into a position you can change easily.','Notice the outline of the contact. Adjust your position if you wish.','Move a little and observe whether the point of contact shifts.','Describe the surface in words, or point to the most noticeable spot.'],
    ['What difference did a small adjustment make?','Which contact point would be easiest to find elsewhere?'],
    [['If contact with the floor suited you','Feet on the floor'],['If you want to carry this awareness into movement','Mindful movement']]);
  ground('A familiar route in detail',6,'Choose a short, accessible route through the room and explore it at your own pace.',
    ['Choose two points a few steps apart, or trace the route with your eyes from your seat.','Pick one landmark you can use to tell that you are halfway.','Travel between them slowly and spot something at the beginning, middle and end.','Pause at your destination and name the detail you remember most clearly.','Repeat once in your usual way and describe one difference.'],
    ['What did the second pass reveal?','How would you adapt this to a familiar place?'],
    [['If moving helped you notice more','Mindful walking'],['If observing from one spot suited you','Room orientation']]);
  ground('Choose a pause before speaking',4,'Try a brief pause before answering an ordinary question.',
    ['Agree on a low-stakes question, such as what you had for breakfast.','Choose a word or gesture that lets your partner know you are ready to answer.','Ask your partner to wait while you notice one natural breath or the chair beneath you.','Notice whether you already know your answer or need a little longer.','Answer when ready, then try once more with a shorter or longer pause.'],
    ['What felt different about having permission to pause?','How would you signal that you need a moment?'],
    [['If breathing provided a comfortable cue','Gentle breathing'],['If you want a pause before acting on an impulse','STOP skill']]);
  ground('A movement menu',5,'Find one small movement that feels comfortable today.',
    ['Choose two comfortable options, such as turning a palm or gently moving a finger.','Check that you have enough room to move comfortably.','Try each once within your comfortable range, stopping whenever you wish.','Notice whether either movement feels easier when you make it smaller.','Choose one to repeat slowly and describe its beginning and end.'],
    ['Which movement felt easiest to choose?','What told you to continue, adjust or stop?'],
    [['If you enjoyed following the movement','Mindful movement'],['If you prefer noticing support while staying still','Feet on the floor']]);
  ground('One minute with an everyday task',5,'Choose something ordinary to do slowly, such as folding a cloth.',
    ['Place the object within reach and decide on one small task.','Observe one detail before you begin, such as the cloth’s edge.','Do it at your own pace, naming one thing you see and one thing you feel.','Pause halfway through and say what your hands are doing.','Finish the task and describe how you knew it was complete.'],
    ['Which detail held your attention?','What everyday routine might offer a similar moment?'],
    [['If using an object helped you stay engaged','Grounding object'],['If you would like to practise with an everyday snack','Mindful eating']]);
  ground('Build a portable cue card',7,'Design a small reminder you could use when attention starts to drift.',
    ['Choose a place where you would like to feel more present.','Picture the moment you might first remember to use the card.','Pick a neutral detail available there, such as the edge of a desk. Write a one-line cue to notice it.','Shorten the cue until you can read it at a glance.','Rehearse reading the cue and name the next action you would take.'],
    ['Which words on your card feel usable?','Where could you keep the cue so you can choose when to use it?'],
    [['If you want to link noticing with a next action','Dropping anchor'],['If a simple description of your surroundings is enough','Room orientation']]);
  ground('Find a detail worth keeping',5,'See whether an ordinary detail is worth lingering over.',
    ['Look nearby for something mildly interesting, such as a shadow or pattern.','Choose a position that lets you view it comfortably.','Give it a few moments, then look away and recall one feature.','Put the detail into a few words as if describing it to a friend.','Look back. Describe a detail your memory kept or changed.'],
    ['What made you choose that detail?','How would you like to notice similar moments in your day?'],
    [['If you would enjoy looking for such details outdoors','Savouring walk'],['If you prefer to collect small moments in writing','Three good things']]);
  feel('Find a word that fits',5,'Try a few words for the feeling in a manageable recent moment.',
    ['Choose a small moment you are comfortable discussing.','Describe what happened in one sentence, sharing only what you choose.','Try three possible words aloud or on paper. Everyday language is welcome.','Say each word in the sentence “At that moment I felt…” and listen for the closest fit.','Keep the closest word, combine two, or invent your own phrase.'],
    ['What makes that word fit?','What might someone misunderstand if you used a different word?'],
    [['If finding a precise word mattered to you','Emotion labelling'],['If you want to trace how that feeling developed','Emotion sequence mapping']]);
  feel('The moment in four frames',8,'Tell a short story about an everyday emotional moment.',
    ['Draw four boxes or use four lines on paper.','Give the event a short title so you can return to one specific moment.','Fill them with what happened, what you noticed inside, what you felt like doing and what you did.','Put a question mark beside anything you cannot remember clearly.','Mark any part you would like to understand better.'],
    ['Where in the sequence did you first notice a change?','Which part deserves a closer look together?'],
    [['If the sequence itself interests you','Emotion sequence mapping'],['If you want to rehearse another response next time','Cope ahead rehearsal']]);
  feel('Two feelings at the same table',6,'Give two feelings about the same situation a turn to speak.',
    ['Pick a manageable decision or change that brings mixed feelings.','Name the situation in one line at the top of the page.','Write a sentence beginning “Part of me feels…” for each feeling.','Give each feeling a turn to finish “What I want you to know is…”','Read both sentences and edit them until each sounds like you.'],
    ['What does each feeling seem connected to?','What would it mean to make a little room for both today?'],
    [['If you would like to practise allowing both feelings','Making room'],['If you want someone to reflect both sides back to you','Double-sided reflection']]);
  feel('A reply you would keep',7,'Write a response you would want to receive after a small setback.',
    ['Pick a setback you can talk about comfortably.','Describe the setback in one sentence without judging how you handled it.','Imagine telling a trusted person about it. Write one reply you would find helpful.','Underline the part of the reply you most want to keep.','Change the reply into words you could say to yourself, even tentatively.'],
    ['Which part felt believable?','What tone would make the message easier to hear?'],
    [['If you would like to develop the message in writing','Compassionate letter'],['If a brief, everyday phrase suits you better','Self-kindness']]);
  feel('What the feeling cares about',6,'Explore what a feeling might tell you about something important.',
    ['Choose a recent feeling that stayed with you.','Describe when the feeling first became noticeable.','Finish “This mattered to me because…” in your own words.','Name the person, quality or activity that your sentence points to.','Write one way you might honour what matters, if you wanted to.'],
    ['What connection do you see between the feeling and what mattered?','Which part of this would you like to carry forward?'],
    [['If you want to explore that link further','Emotions and values'],['If you have an action you want to try','Committed action']]);
  feel('The comfort shortlist',7,'Put together a short menu of responses you might actually welcome on a hard day.',
    ['List one kind thing to hear, one thing to do and one kind of company you might like.','Choose a manageable example of a hard day to picture while making your list.','Cross out anything that feels unhelpful or unrealistic.','Beside each remaining option, note what you would need in order to try it.','Pick one option and describe how you could ask for it or try it.'],
    ['What makes one option more usable than another?','How could someone check whether you want that support?'],
    [['If a familiar sensory comfort stands out','Sensory self-soothing'],['If you would like a plan you can reach for when upset','Distress action plan']]);
  feel('The urge and the choice',5,'Explore the space between a mild everyday urge and what you choose to do.',
    ['Recall a low-stakes urge, such as checking a notification.','Name where you were and what you were doing just before the urge appeared.','Describe what signalled the urge and list two responses you could choose.','For each response, picture what would happen in the next minute.','Imagine a brief pause, then name which response you would prefer this time.'],
    ['What made that response a good fit here?','What would make the pause easier to use?'],
    [['If you want to notice an ordinary urge as it changes','Urge surfing'],['If you prefer a short sequence for pausing and choosing','STOP skill']]);
  feel('An emotion across the day',8,'Sketch how one feeling changed on an ordinary day.',
    ['Choose a recent day and mark morning, afternoon and evening.','Give the feeling a name or choose a mark to stand for it.','Place a word or colour beside each time, adding any people or events you recall.','Draw a line between the moments where your experience changed.','Choose one change you are curious about.'],
    ['What else was happening around that change?','What would you want to observe another day before drawing conclusions?'],
    [['If interactions seem worth exploring','Linking mood and interpersonal events'],['If you want to compare activities and mood over several days','Activity monitoring']]);
  feel('After a difficult exchange',7,'Explore what you wanted to hear in a mildly frustrating conversation.',
    ['Choose an exchange that feels manageable to revisit.','Give the exchange a short title instead of retelling every detail.','Write what you were trying to communicate and what the other person seemed to hear.','Mark one word in your message that you wish the other person had noticed.','Draft one sentence that would have helped you feel heard.'],
    ['What felt most important for someone to recognise?','How would you know a response had understood you accurately?'],
    [['If you want to respond to feeling dismissed','Recovering from invalidation'],['If you would like to practise checking understanding together','Reflective listening']]);
  feel('Rehearse tomorrow’s small hurdle',8,'Try out a response to a predictable, manageable difficulty.',
    ['Name one specific situation you expect soon and a feeling that might show up.','Describe the first cue that would tell you the situation has started.','Choose a small action or sentence you would like to try.','Choose whether to rehearse silently, say the words aloud or ask someone to play the other part.','Play it through once, then change one detail to make it easier.'],
    ['Which part sounded like something you would actually do?','What would help you decide whether to use a different response?'],
    [['If a rehearsal helped you feel more prepared','Cope ahead rehearsal'],['If the situation involves setting a limit','Assertive refusal']]);
  window.sessionActivities.push(...records);
})();
