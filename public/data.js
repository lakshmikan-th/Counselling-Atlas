// Paraphrased practice guides. Flexible counselling skills use illustrative practice sequences.
(() => {
  const references = {
    senses: ['NHS inform · Grounding exercises', 'https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/grounding-exercises/'],
    who: ['WHO · Doing What Matters in Times of Stress', 'https://tdr.who.int/home/our-work/global-engagement/9789240003927'],
    relax: ['US Department of Veterans Affairs · Stress Less therapist manual', 'https://www.mirecc.va.gov/MIRECC/visn16/docs/Franklin_Relaxation_Therapist_Manual.pdf'],
    breathe: ['NHS inform · Belly breathing', 'https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/belly-breathing-exercise'],
    muscles: ['NHS inform · Progressive muscle relaxation', 'https://www.nhsinform.scot/healthy-living/mental-wellbeing/breathing-and-relaxation-exercises/progressive-muscle-relaxation'],
    reframe: ['NHS · Reframing unhelpful thoughts', 'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/reframing-unhelpful-thoughts/'],
    worry: ['NHS · Tackling your worries', 'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/tackling-your-worries/'],
    task: ['NHS · Tackling your to-do list', 'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/tackling-your-to-do-list/'],
    urge: ['US Department of Veterans Affairs · Urge surfing', 'https://www.mirecc.va.gov/visn5/EBT/CBT-SUD/Urge-Surfing.asp'],
    letter: ['Centre for Clinical Interventions · Self-compassionate thinking', 'https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Building-Self-Compassion/Building-Self-Compassion---05---Self-Compassionate-Thinking.pdf'],
    distress: ['Centre for Clinical Interventions · Tolerating distress', 'https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Facing-Your-Feelings/Facing-Your-Feelings---04---Tolerating-Distress.pdf'],
    mi: ['SAMHSA · Motivational interviewing as a counselling style', 'https://www.ncbi.nlm.nih.gov/books/NBK571068/'],
    no: ['Centre for Clinical Interventions · How to say no assertively', 'https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Assert-Yourself/Assert-Yourself---06---How-to-Say-No-Assertively.pdf'],
    act: ['US Department of Veterans Affairs · ACT strategies guide', 'https://www.mirecc.va.gov/visn16/docs/act-strategies-guide.pdf'],
    record: ["NHS · Thought record, seven prompts", "https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/thought-record/"],
    solve: ["NHS · Problem solving", "https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/problem-solving/"],
    sort: ["Motivational Interviewing Network of Trainers · Personal Values Card Sort, five-category version", "https://motivationalinterviewing.org/sites/default/files/valuesinstructions.pdf"],
    ruler: ["SAMHSA TIP 35 · Exhibit 3.9, Importance Ruler", "https://ncbi.nlm.nih.gov/sites/books/NBK571068/box/ch3.b12/?report=objectonly"],
    test: ["CCI · Behavioural experiment record, Overcoming Avoidance", "https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Stepping-out-of-Social-Anxiety/Stepping-out-of-Social-Anxiety---Module-3---Overcoming-Avoidance.pdf"],
    activation: ["CCI · Behavioural Activation Worksheet", "https://www.cci.health.wa.gov.au/-/media/CCI/Mental-Health-Professionals/Depression/Depression-Worksheets/Depression-Worksheet---02---Behavioural-Activation.pdf"],
    graded: ["CCI · Grading Tasks for Anxiety and Depression", "https://www.cci.health.wa.gov.au/-/media/CCI/Treatment-worksheets/Mood-Management-Course/MMC---Graded-tasks-and-Graded-exposure-Worksheet.pdf"],
  };

  const families = {
    Grounding: [
      ["5–4–3–2–1 grounding", "Use details in the room to bring attention back to the present.", [
        "Look around from a comfortable position. Pick out five things you can see.",
        "Notice four separate points of physical contact, such as clothing against skin.",
        "Listen for three different sounds.",
        "Notice two scents, if available.",
        "Notice one taste already present. Skip or adapt a sense that is unavailable.",
      ], "Which detail was easiest to stay with?", "senses"],
      ["Feet on the floor", "Find a point where your body meets a steady surface.", [
        "Notice the thought or feeling pulling your attention away.",
        "Slow down and press both feet gently into the floor, or notice another steady point of contact.",
        "Move or stretch comfortably and feel your body supported.",
        "Look around and return your attention to the person or activity in front of you.",
      ], "Where can you feel the support most clearly?", "who"],
      ["Grounding object", "Use a familiar object as a focus for touch.", [
        "Choose a small neutral item you can hold comfortably.",
        "Explore its surface with your fingers and describe a detail you can feel.",
        "Notice another property such as its weight or temperature. Return to that detail when attention wanders.",
        "If it helps, choose a familiar item to keep available for another occasion.",
      ], "How would you describe it to someone who cannot see it?", "relax"],
      ["Room orientation", "Locate yourself through ordinary features of your surroundings.", [
        "With eyes open, take in your immediate surroundings.",
        "Describe an ordinary feature precisely, such as the position of a window.",
        "Find another detail using a different sense, such as the sound of a fan.",
        "Continue describing the room silently or aloud, checking which details bring your attention back to the present.",
      ], "What tells you that you are here, in this room?", "relax"],
      ["Gentle breathing", "Explore an easy breathing rhythm without forcing a deep breath.", [
        "Get comfortable and rest one hand on your chest and the other on your abdomen.",
        "Breathe in gently through your nose and feel your lower hand rise.",
        "Let the air out through your mouth and notice that hand settle.",
        "Continue at an easy pace for up to three to five minutes if comfortable. Resume ordinary breathing sooner if uneasy or light-headed.",
      ], "What pace feels comfortable to you?", "breathe"],
      ["Muscle relaxation", "Compare the sensations of gentle muscle tension and release.", [
        "Find a comfortable supported position. Skip any painful muscle group.",
        "As you breathe in, gently tighten one group, such as a hand and forearm.",
        "Keep the tension gentle for several seconds.",
        "Release it as you exhale and notice how the resting muscles feel.",
        "Repeat on the other side. Work through the legs, trunk, shoulders and face as comfortable.",
        "Check for remaining tension and let it ease on an out-breath.",
      ], "What changed when you let go?", "muscles"],
    ],
    Cognitive: [
      ["Thought record", "Look closely at one thought linked to a change in mood.", [
        "Describe one specific event that brought a change in mood.",
        "Name the feelings you had at the time.",
        "Write down the thought that went with those feelings, using the words you remember.",
        "List the observations that seem to support that thought.",
        "List observations that challenge it, including relevant exceptions.",
        "Form a balanced interpretation that takes both sets of observations into account.",
        "Read your new interpretation and record how you feel now, including any feelings that stayed the same.",
      ], "What went through your mind at that moment?", "record"],
      ["Evidence checking", "Separate observations from assumptions about a difficult event.", [
        "Write down the exact prediction or conclusion you want to examine.",
        "Identify observations that support it. Separate what happened from what you inferred.",
        "Look for exceptions and other explanations that fit the evidence.",
        "Try wording a revised conclusion. Leave uncertainty in it where the facts are incomplete.",
      ], "Which part do you know, and which part are you guessing?", "reframe"],
      ["Perspective taking", "Examine a judgement from the standpoint of a trusted friend.", [
        "Bring to mind a judgement you made about yourself in a particular situation.",
        "Imagine a friend having that same thought about themselves.",
        "Consider what facts, circumstances or alternative explanations you would invite them to notice.",
        "Offer yourself a similarly balanced response and check which parts feel believable.",
      ], "What would you want your friend to take into account?", "reframe"],
      ["Thinking styles", "Identify a recurring pattern in how an event is interpreted.", [
        "Catch the wording of a thought when you notice a mood shift.",
        "Look for a familiar thinking habit, such as predicting the worst or treating one setback as a rule.",
        "Check the assumption against what you know about this particular event.",
        "Try wording a more flexible thought. If the original thought persists, notice the habit when it appears again.",
      ], "Is there another explanation that also fits?", "reframe"],
      ["Worry time", "Give recurring everyday worries a specific time for attention.", [
        "Make a brief note of each worry.",
        "Reserve a regular 10–15 minute period to review the notes.",
        "When worry returns during the day, remind yourself of the appointment and return to the current activity.",
        "During the review, distinguish practical concerns from hypothetical ones.",
        "For practical concerns, act now or write down what you will do and when.",
        "Acknowledge what lies outside your control.",
        "Bring attention back to the present with an activity that helps you re-engage.",
      ], "Which worry still needs attention when you return to the list?", "worry"],
      ["Cognitive defusion", "Notice a thought as something the mind is saying.", [
        "Notice when a thought has captured your attention.",
        "Name it as a thought, using wording such as “My mind is predicting a setback.”",
        "Notice the words again and gently reconnect with your current activity.",
      ], "What happens when you hear it as a thought?", "who"],
    ],
    Behavioural: [
      ["Activity monitoring", "Notice links between daily activities and changes in mood.", [
        "Choose an activity and record its date.",
        "Before starting, rate low mood, pleasure and accomplishment separately from 0 to 8.",
        "After the activity, use the same scales again.",
        "Compare the ratings and repeat across other activities. Look for patterns in your own experience.",
      ], "When did your energy shift, even a little?", "activation"],
      ["Activity scheduling", "Make room for a manageable activity that matters to you.", [
        "List activities you have been putting off or have stopped doing.",
        "Plan the week using separate colours for routine tasks, necessary tasks and things you enjoy.",
        "Check the balance and give one overlooked activity a realistic place in the week.",
        "Try the plan with an aid that fits the task, such as a reminder or a short start.",
        "Review how the balance felt and adjust the next week.",
      ], "What would make this realistic on an ordinary day?", "task"],
      ["Graded tasks", "Break a difficult task into smaller, achievable actions.", [
        "Define the larger goal in terms of something you could actually do.",
        "Break it into several actions small enough to practise over time.",
        "Arrange them by difficulty. If useful, rate anticipated distress for each from 0 to 100.",
        "Start with a manageable action and revisit the next rung after trying it.",
      ], "What is the smallest piece you could begin with?", "graded"],
      ["Five-minute start", "Make starting a postponed task a brief experiment.", [
        "Choose one postponed routine task and identify where to begin.",
        "Set a timer for five minutes and start that part.",
        "When it rings, check your energy and decide whether to stop or continue.",
      ], "What could you do in the first minute?", "task"],
      ["Problem solving", "Work through a specific difficulty that is open to action.", [
        "Identify an area of life that matters to you and a problem within it.",
        "Distinguish a difficulty you can act on from a hypothetical worry.",
        "Spend five to ten minutes generating options. Compare their practical costs, likely benefits and resources.",
        "Choose one option. Specify the action, timing and support you need, then try it.",
        "If the issue needs more time, reserve a short period for worrying about it.",
        "Make space for a relaxing activity between attempts.",
        "Review what worked and what you would change.",
        "If useful, keep a journal of recurring problems and strategies that helped.",
      ], "What would a small improvement look like?", "solve"],
      ["Behavioural experiment", "Test a prediction through a safe, agreed action.", [
        "Describe what you predict will happen in one specific situation.",
        "Rate your current anxiety from zero to ten.",
        "Agree on a safe, manageable action that tests the prediction.",
        "Before trying it, identify evidence that could support or challenge it.",
        "Carry out the agreed action and record what you actually observed.",
        "Compare the results with the prediction. Describe what you learned and what further observation would help.",
      ], "What observation would help us learn something either way?", "test"],
    ],
    Emotional: [
      ["Emotion labelling", "Find words for a feeling while leaving room for uncertainty.", [
        "Notice the feeling as it arises.",
        "Choose a word that seems to fit and name it gently to yourself.",
        "Let your attention broaden again to include your surroundings and what you are doing.",
      ], "Is it closer to disappointment, hurt, or something else?", "who"],
      ["Making room", "Practise allowing a manageable feeling to be present.", [
        "Notice a manageable feeling with curiosity. Explore its shape or location if that helps.",
        "Give the experience a name in your own words.",
        "As you breathe, picture space around the feeling and allow it to change at its own pace.",
        "Reconnect with your surroundings and choose where you want to direct your attention next.",
      ], "Can you notice the feeling and the room at the same time?", "who"],
      ["Urge surfing", "Observe a familiar craving as its sensations change.", [
        "Sit comfortably and notice where a manageable craving shows up in your body. Name the areas you notice.",
        "Stay with one area. Describe its size, temperature or tension and watch how the sensation shifts.",
        "Visit the other areas in turn. Follow the sensations as they build, linger or ease, without needing the urge to disappear.",
      ], "What changed while you were observing?", "urge"],
      ["Compassionate letter", "Respond to a difficult moment in the voice of a caring friend.", [
        "Write to yourself about one specific difficulty, from a caring perspective.",
        "Acknowledge why it hurts and which feelings make sense in context.",
        "Consider a way this difficulty connects with experiences other people also have.",
        "Offer another perspective or a practical suggestion that respects your circumstances.",
        "Close the letter in a warm, believable voice and sign it.",
      ], "Which line feels both kind and believable?", "letter"],
      ["Distress action plan", "Prepare a short personal plan for manageable waves of distress.", [
        "List common situations or internal experiences that trigger distress.",
        "Write your own early warning signs across thoughts, feelings, sensations and actions.",
        "Identify an unhelpful escape response and a feasible alternative.",
        "Write a brief acceptance script for noticing the emotion, allowing it, staying present and responding if it returns.",
        "List activities that soothe you or help you re-engage. Keep the plan somewhere you can use it.",
      ], "What tends to help you stay with a difficult minute?", "distress"],
      ["Self-kindness", "Offer a small act of care during a hard moment.", [
        "Recognise a moment of hurt and notice any harsh inner commentary.",
        "Name the self-critical thought as something your mind is saying.",
        "Try speaking to yourself in a caring voice.",
        "If comfortable, rest a hand gently on your body as a gesture of care.",
      ], "What would caring for yourself look like for the next minute?", "who"],
    ],
    Relational: [
      ["Open questions", "Invite the client to describe an experience in their own words.", [
        "Listen for an experience the client wants to explore.",
        "Use a question that gives them room to describe it in their own words.",
        "Listen through the answer, then reflect a detail before choosing your next question.",
      ], "What was the hardest part of that conversation for you?", "mi"],
      ["Reflective listening", "Offer your understanding of what the client meant.", [
        "Listen for meaning, feeling or emphasis in what the client says.",
        "Offer your best understanding in a short statement.",
        "Pause for their response.",
        "Use any correction to refine the next reflection.",
      ], "It sounds as though you felt left out when plans changed.", "mi"],
      ["Double-sided reflection", "Give both sides of ambivalence room in one reflection.", [
        "Listen for the person’s reasons for keeping things as they are and for changing.",
        "Reflect their reasons for staying the same first.",
        "Connect those reasons to their own reasons for change using “and”.",
        "Pause so they can clarify either side.",
      ], "You value the familiar routine, and part of you wants a change.", "mi"],
      ["Affirmation", "Acknowledge a specific strength or effort in the client’s story.", [
        "Listen for a concrete effort, choice or strength.",
        "Describe the specific evidence you heard in a sincere statement focused on the client.",
        "Leave room for their own understanding of that strength.",
      ], "You made that call even though asking for help felt difficult.", "mi"],
      ["Collaborative summary", "Gather the client’s main points and check what you understood.", [
        "Choose the points the client has emphasised.",
        "Gather them into a brief account, including relevant reasons for change or ambivalence.",
        "Ask what you missed or misunderstood.",
        "Use their corrections when deciding together where to go next.",
      ], "What have I missed that you would want me to include?", "mi"],
      ["Assertive refusal", "Rehearse a clear response to an unwanted everyday request.", [
        "Identify a request you want to decline and decide what you can genuinely offer.",
        "Choose a direct refusal or give a short reason. Offer another time only when you mean it.",
        "Practise expressing the limit calmly in your own words.",
        "If the request continues, repeat the same limit rather than finding new reasons.",
      ], "How would you say no in words that sound like you?", "no"],
    ],
    Values: [
      ["Values card sort", "Use value words to identify personally meaningful priorities.", [
        "Lay out five headings in order of personal importance.",
        "Shuffle the 50 value cards and set aside two blank cards.",
        "Invite the client to place every card under a heading, adding personal values on the blanks if desired. Allow up to ten in the highest category.",
        "Check the size of that highest pile together.",
        "Ask the client to rank just those top values in order.",
        "Confirm which value they placed first.",
        "Record each card’s category and the ranking of the highest-priority cards.",
      ], "Which card feels most yours?", "sort"],
      ["Values by life area", "Explore how you want to act in one part of life.", [
        "Select life areas that matter to you, such as friendships or learning.",
        "For each area, write the qualities you want your actions to express.",
        "Rate the area’s importance from 0 to 2. Record recent valued actions as none, one, or two or more in the past week.",
        "List one concrete way to act on each chosen value.",
      ], "How would a friend notice that quality in action?", "act"],
      ["Meaningful moments", "Find a value in a remembered moment that felt worthwhile.", [
        "Settle briefly and recall one moment of feeling engaged, connected or fully yourself.",
        "Revisit the moment at a comfortable pace, allowing mixed feelings.",
        "Write a description that helps another person picture what made the moment meaningful.",
      ], "Which part of that moment would you like more of?", "act"],
      ["Importance ruler", "Explore the personal importance of a change the client is considering.", [
        "Agree on a possible change and ask how important it currently feels on a 0–10 scale.",
        "If the number is above zero, ask what places it above a lower rating. At zero, invite the client to describe what the rating means.",
        "Ask what might make it slightly more important, if anything. At the top of the scale, explore what already matters.",
      ], "What gives that number its meaning for you?", "ruler"],
      ["Committed action", "Translate a chosen value into an achievable next step.", [
        "Choose a quality you personally want to express.",
        "Identify one small opportunity to live by it in the coming week.",
        "Specify what you will do or say and put the action into practice.",
      ], "What small action would express that value today?", "who"],
      ["Emotions and values", "Explore whether a feeling points to something the person cares about.", [
        "Choose an emotion you recognise from a particular occasion.",
        "Describe what was happening when you felt it.",
        "Identify what you cared about in that moment, if a connection fits.",
        "Try another row with a different emotion and compare what mattered across situations.",
      ], "What might this tell you about what matters to you?", "act"],
    ],
  };

  window.techniques = Object.entries(families).flatMap(([family, rows]) =>
    rows.map(([name, summary, steps, prompt, reference]) => {
      const [source, url] = references[reference];
      return { name, family, summary, steps, prompt, source, url, sequenceSource: source, sequenceUrl: url };
    })
  );
})();
