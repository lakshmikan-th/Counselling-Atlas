// Original session invitations. Suggested guides carry their own practice references.
(() => {
  const cards = [];
  function add(family, title, minutes, prompt, steps, debrief, first, second) {
    cards.push({ title, family, minutes, prompt, steps, debrief, suggestions: [first, second].map(([when, technique]) => ({when, technique})) });
  }
  const r = 'Relational', v = 'Values';
  add(r, 'Design your support menu', 8, 'When you have a difficult day, what kind of company would actually help?',
    [
      "Think of a recent day when some company would have been welcome.",
      "List three kinds of support you might want, such as quiet company, practical help or a listening ear.",
      "Beside each, add a person, group or service you would feel comfortable approaching. Leave gaps if you like.",
      "Circle the person or setting that feels easiest to approach.",
      "Choose one kind of support and finish the sentence “What would help today is…”"
    ],
    ['Which kind of support is hardest to find?', 'What would make it easier to ask?'],
    ['You would like to find more places to turn.', 'Social connections map'], ['You know whom to ask and want words for the request.', 'DEAR MAN request']);
  add(r, 'Replay three lines', 7, 'Choose a recent, ordinary exchange that came out differently than you intended.',
    [
      "Give the exchange a short title so you can picture the moment.",
      "Write the opening line, the reply and what you said next, as you remember them.",
      "Underline the point where your intended meaning seemed to get lost.",
      "Write the message you hoped the other person would take away.",
      "Try one different sentence at that point. You can keep this rehearsal private."
    ],
    ['What were you hoping the other person would hear?', 'What would you want to find out about their side?'],
    ['You want to unpack how the exchange unfolded.', 'Communication analysis'], ['You would like to try out different words aloud.', 'Interpersonal role-play']);
  add(r, 'Make space for a no', 6, 'Pick a small invitation you might want to decline.',
    [
      "Picture the time or energy you would like to keep for yourself.",
      "Choose a fictional or low-stakes invitation.",
      "Write two responses you could genuinely use, one short and one warmer.",
      "Underline the words that make your answer clear.",
      "Read each aloud or silently and choose the wording that fits."
    ],
    ['Which wording sounds most like you?', 'What are you hoping to protect by saying no?'],
    ['You want to practise saying the boundary clearly.', 'Assertive refusal'], ['You are weighing the relationship against your own priorities.', 'Interpersonal priorities']);
  add(r, 'Draw the listening you want', 6, 'What would good listening look like if someone could see it?',
    [
      "Recall a time when you felt able to finish a thought.",
      "Sketch or list three things a listener might do while you speak.",
      "Mark one response that helps and one that interrupts your train of thought.",
      "Put the response you prefer into a request, such as “Could you let me finish first?”",
      "Invite your counsellor to try the helpful response with a neutral topic, or rehearse the request yourself."
    ],
    ['What helped you keep talking?', 'How would you explain your preference to someone else?'],
    ['You would like someone to check whether they understood you.', 'Reflective listening'], ['You would like more room to tell the story in your own words.', 'Open questions']);
  add(r, 'Compare the job descriptions', 9, 'Choose a shared responsibility where expectations feel unclear.',
    [
      "Name one shared task, such as shopping, cleaning or arranging a meeting.",
      "Write what you thought your part would be.",
      "Write what you have actually agreed with the other person, and mark anything you have only guessed.",
      "Choose the expectation that makes the biggest difference to your day.",
      "Draft one question that might clear up a difference. Use a fictional example if you prefer."
    ],
    ['Which expectation surprised you when you saw it written down?', 'What would a workable agreement look like?'],
    ['You want to understand the difference between your expectations.', 'Clarifying role expectations'], ['You would like to practise a conversation about the agreement.', 'Interpersonal role-play']);
  add(r, 'A repair you could offer', 8, 'Think of a small misunderstanding where you would like to take responsibility for your part.',
    [
      "Choose an example small enough to discuss comfortably.",
      "Describe your own action in one sentence.",
      "List a possible effect and something you would need to ask the other person about.",
      "Write a question that leaves room for them to describe the effect in their own words.",
      "Write a repair you could offer if it is welcome. You decide whether to use it."
    ],
    ['Which part is within your control?', 'How could the other person tell you what would help?'],
    ['You would like a concrete way to put something right.', 'Repairing consequences'], ['You want to hear what the experience was like for them.', 'Reflective listening']);
  add(r, 'Trace a moment of teamwork', 7, 'Choose a time when sharing a task went more easily than usual.',
    [
      "Give the shared task a name and recall who was there.",
      "Draw two columns, one for each person.",
      "Write one action each of you took that helped.",
      "Draw a line between one person’s action and the other person’s response.",
      "Circle one action you might invite or repeat next time."
    ],
    ['What made it easier to work together that day?', 'Which contribution would you like to acknowledge?'],
    ['You want to identify the helpful difference.', 'Exception finding'], ['You want to name a specific strength or effort.', 'Affirmation']);
  add(r, 'Choose a conversation opener', 5, 'Imagine joining a low-pressure conversation you would like to be part of.',
    [
      "Picture the group, where they are and what they are doing.",
      "Choose a setting that interests you.",
      "Prepare two possible opening lines based on something you share with the group.",
      "Say one line and leave a pause long enough for someone else to join in.",
      "Try each line with your counsellor or quietly to yourself. Leave space for a reply."
    ],
    ['Which opening felt natural?', 'What clues would help you decide whether to continue?'],
    ['You would like to practise entering a conversation.', 'Joining a conversation'], ['You want an opening that invites a fuller reply.', 'Open questions']);
  add(r, 'Set the session menu', 5, 'If today’s conversation could cover just one thing well, what would you choose?',
    [
      "Think about what has been taking up your attention since the last session.",
      "Write up to three topics on separate slips or say them aloud.",
      "Place the topic you want first at the top and set the others aside.",
      "Choose whether you want listening, help exploring options or time to practise something.",
      "Describe one sign that talking about it today was useful."
    ],
    ['What gives that topic priority today?', 'How would you like your counsellor to help with it?'],
    ['You want help deciding between competing topics.', 'Agenda mapping'], ['You know the topic and want to describe a useful outcome.', 'Best hopes question']);
  add(r, 'Draw a before-and-after role', 9, 'Choose an everyday role that has changed, such as starting a course or joining a team.',
    [
      "Name the role that changed and roughly when the change happened.",
      "Divide a page into “before” and “now”.",
      "Add one routine, expectation and source of support under each.",
      "Place a star beside a routine or source of support you would like to bring forward.",
      "Circle something you miss and something you would like to develop."
    ],
    ['Which change has taken the most getting used to?', 'What would help you settle into the new role?'],
    ['You want to explore what changed or was lost.', 'Role transition review'], ['You want to find people who could support the transition.', 'Social connections map']);

  add(v, 'Two good things competing', 8, 'Think of one decision where both options matter to you.',
    [
      "Name one decision you expect to face this week.",
      "Name the two options without choosing yet.",
      "Write what each option would honour, such as rest, fairness or connection.",
      "Describe one real cost of choosing each option.",
      "Sketch one small choice that could leave room for both, even imperfectly."
    ],
    ['What would you miss if you set either option aside?', 'Which trade-off feels workable this week?'],
    ['You would like both sides of your decision heard.', 'Double-sided reflection'], ['You feel ready to choose a next move.', 'Choice point']);
  add(v, 'Keep three words', 6, 'Choose words that describe how you want to show up.',
    [
      "Picture one person or place where you want to bring more of yourself.",
      "Write six qualities you care about. You can borrow words like curious, honest or gentle.",
      "Choose three you would keep even if nobody else saw them.",
      "Pick the word you would most like to put into practice there.",
      "Give one everyday example of your favourite word in action."
    ],
    ['Which choice was hardest to make?', 'What does your chosen word mean in your own language?'],
    ['You would like to compare more qualities.', 'Values card sort'], ['You want to turn a quality into something doable.', 'Committed action']);
  add(v, 'Find the ordinary highlight', 6, 'Recall a small moment from the past week that felt worth keeping.',
    [
      "Picture the place, the people and what happened just before the moment.",
      "Describe the scene in two or three lines.",
      "Underline what you or someone else did that made it matter.",
      "Write the quality you see in the action you underlined.",
      "Give the moment a title that captures what you care about."
    ],
    ['Which detail carries the most meaning for you?', 'Where else would you like to experience that quality?'],
    ['You want to understand why this moment mattered.', 'Meaningful moments'], ['You want to look for other places to express the same quality.', 'Values by life area']);
  add(v, 'The finish line and the direction', 7, 'Pick something you hope to achieve and look at what makes it worth doing.',
    [
      "Choose a goal you would still care about if nobody else knew about it.",
      "Write a goal with a clear finish line.",
      "Complete “While I work towards this, I want to be someone who…”",
      "Underline the quality in your sentence, such as patience or dependability.",
      "Name something you can do in that spirit today, even if the goal takes time."
    ],
    ['What part of your answer can you practise now?', 'What would count as progress on a difficult day?'],
    ['You want to separate the goal from the quality behind it.', 'Values and goals'], ['You already have an action and want to plan when to try it.', 'Committed action']);
  add(v, 'Read your week in colours', 9, 'Look at how your time was spent on an ordinary day.',
    [
      "Choose a recent day you can recall without checking a calendar.",
      "List the day’s main activities in order.",
      "Mark each activity with a colour or symbol for a quality it expressed, if any.",
      "Add a simple key so you can remember what each colour or symbol means.",
      "Circle one spot where you would like to add a little more of a chosen quality."
    ],
    ['What did the colours help you notice?', 'Which change would fit the time and energy you have?'],
    ['You want to compare areas of life.', 'Values by life area'], ['You want to review how closely actions matched a chosen direction.', 'Values bull’s-eye']);
  add(v, 'Write a postcard from next month', 8, 'Imagine an ordinary day next month that feels a little closer to what you want.',
    [
      "Choose one part of the day to picture, such as arriving home.",
      "Write a postcard describing where you are and one thing you are doing.",
      "Underline one detail you have some influence over.",
      "Describe one sign that this detail is starting to happen.",
      "Add a short line about who or what could support that detail."
    ],
    ['What is different in the scene you pictured?', 'Which part would you choose to begin with?'],
    ['You would like to explore the future scene in more detail.', 'Looking forward'], ['You want help translating a hopeful image into a planned step.', 'Change planning']);
  add(v, 'A value in someone else’s words', 7, 'Recall a line from a book, song or conversation that has stayed with you.',
    [
      "Choose a line you are comfortable discussing and recall where you heard it.",
      "Paraphrase the line in a few words. You can make up a line if you prefer.",
      "Underline the part that matters to you and write what it means in your own life.",
      "Write a short version that sounds like something you would say yourself.",
      "Describe a moment when you lived by that idea or chose to question it."
    ],
    ['Which part of that message feels like your own?', 'When would you choose to follow it differently?'],
    ['You would like to revisit a meaningful moment.', 'Meaningful moments'], ['You want to explore how someone helped shape your sense of what matters.', 'Re-membering conversations']);
  add(v, 'Make room for a smaller promise', 6, 'Choose a meaningful action that feels too big for the week ahead.',
    [
      "Choose a promise you can change without needing someone else’s permission.",
      "Write the action as you first imagined it.",
      "Keep the same intention and make a version that takes two minutes.",
      "Name a cue you already encounter, such as putting your keys away.",
      "Choose where the small version could happen and what might get in the way."
    ],
    ['What still matters about the smaller version?', 'What would make this a promise you actually want to keep?'],
    ['You want to divide a big action into manageable pieces.', 'Graded tasks'], ['You want to practise following through on a chosen value.', 'Committed action']);
  add(v, 'Take apart a “should”', 8, 'Pick a low-pressure expectation you often describe with the word “should”.',
    [
      "Choose an example where you have some freedom over your response.",
      "Write the sentence as you usually hear it.",
      "Write what appeals to you about it and what feels imposed.",
      "Name one benefit and one cost of following the expectation this week.",
      "Rewrite it as a choice you would be willing to consider, including the option to decline."
    ],
    ['Whose priorities do you hear in the original wording?', 'What wording gives you more ownership of the decision?'],
    ['You want space to decide for yourself.', 'Emphasising autonomy'], ['You want to explore whether this expectation serves you over time.', 'Workability review']);
  add(v, 'Borrow a quality you admire', 7, 'Think of someone, real or fictional, whose way of handling a situation stayed with you.',
    [
      "Choose a scene you remember clearly enough to describe in a sentence.",
      "Describe one specific action they took.",
      "Name the quality you saw in it, using your own words.",
      "Choose a situation this week where that quality might be useful.",
      "Imagine a small, different action that could express that quality in your own life."
    ],
    ['What drew you to that particular action?', 'How would your version fit the person you want to be?'],
    ['You want to explore someone’s influence on your sense of self.', 'Re-membering conversations'], ['You want to try the quality in one concrete situation.', 'Committed action']);
  window.sessionActivities.push(...cards);
})();
