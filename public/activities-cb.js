// Original session activities. Technique links open the corresponding source-backed guides.
(() => {
  const activities = [];
  function activity(family, title, minutes, prompt, steps, debrief, next) {
    activities.push({title, family, minutes, prompt, steps, debrief,
      suggestions: next.map(([when, technique]) => ({when, technique}))});
  }
  const cognitive = (...args) => activity('Cognitive', ...args);
  const behavioural = (...args) => activity('Behavioural', ...args);

  cognitive('Replay the camera footage', 6, 'Would you like to look at a small misunderstanding from two angles?', [
    "Choose a small misunderstanding you feel comfortable revisiting.",
    "Picture the room and the people involved.",
    "Describe the words and movements a recording could capture.",
    "Write what you thought those details meant at the time.",
    "Mark one thing you would need to ask the other person to know."
  ], ['Which detail most influenced your interpretation?', 'What might help you understand the missing part?'], [
    ['If you want to weigh one interpretation against the observations', 'Evidence checking'],
    ['If you want to hear how the exchange could look to someone else', 'Perspective taking']
  ]);
  cognitive('Edit the headline', 5, 'What headline would your mind give a small setback?', [
    "Choose an everyday disappointment and give it a newspaper headline.",
    "Underline the word that carries the strongest judgement.",
    "List two details a reporter could verify.",
    "Write a second headline using those details.",
    "Read both aloud and circle the version that fits best."
  ], ['What did each headline draw your attention to?', 'Which wording feels most accurate to you?'], [
    ['If a familiar pattern of judgement stands out', 'Thinking styles'],
    ['If you want to capture the whole event and your reaction', 'Thought record']
  ]);
  cognitive('Put a rule on trial', 8, 'Would you like to examine a rule you feel expected to live by?', [
    "Finish the sentence “I should always…” with a familiar expectation.",
    "Recall one time the rule helped you.",
    "Recall a time following the same rule cost you something.",
    "Rewrite the rule so it allows a reasonable exception.",
    "Read the new version against both occasions and adjust the wording."
  ], ['Where do you think this rule came from?', 'What would help you decide when an exception makes sense?'], [
    ['If you want to practise using a more adaptable standard', 'Flexible rules'],
    ['If you are undecided about changing the standard', 'Costs and benefits of perfectionism']
  ]);
  cognitive('Give a worry an address', 6, 'Could we sort two worries by what each one needs from you?', [
    "Write down two ordinary worries, one per line.",
    "Underline what you already know about each situation.",
    "Mark any part you can act on today.",
    "Beside that part, write one small action you could take.",
    "Choose when to revisit anything you cannot act on now."
  ], ['Which worry was harder to place, and why?', 'What would make it easier to return to what you were doing?'], [
    ['If you want help deciding which worries have a practical next step', 'Worry tree'],
    ['If the same worry repeatedly interrupts other things', 'Worry time']
  ]);
  cognitive('Draw the whole team', 8, 'Would it help to map who or what contributed to a minor mishap?', [
    "Choose a minor shared mishap, such as a meeting starting late.",
    "List the people and circumstances that affected it.",
    "Add your own contribution if it belongs on the list.",
    "Draw a circle and give each factor a slice that reflects your best estimate.",
    "Leave a slice for missing information and label one detail you would like to clarify."
  ], ['Which factor was easiest to overlook?', 'Which part, if any, would you like to address?'], [
    ['If you want to revisit how much responsibility you assign yourself', 'Responsibility pie'],
    ['If a practical obstacle is now clear', 'Problem solving']
  ]);
  cognitive('Trace a prediction', 7, 'Would you like to unpack one prediction that keeps coming up?', [
    "Pick a low-stakes event coming up this week.",
    "Write the ending you first expect.",
    "Add an ordinary ending and a different plausible alternative.",
    "Choose one observable detail that could help you tell the endings apart.",
    "Describe how you could respond if the difficult ending happens."
  ], ['Which ending did your mind go to first?', 'What would tell you afterwards how well the prediction fit?'], [
    ['If one difficult ending crowds out the other possibilities', 'Decatastrophising'],
    ['If you want to compare a prediction with a safe real-life observation', 'Behavioural experiment']
  ]);
  cognitive('Find the overlooked credit', 6, 'Would you like to look for the effort inside an ordinary achievement?', [
    "Pick one small thing you managed recently.",
    "List the actions you took to make it happen.",
    "Note any help, resources or good fortune involved.",
    "Circle one action that was your own contribution.",
    "Give yourself credit for that action in a sentence you can believe."
  ], ['Which part felt hardest to give yourself credit for?', 'What made the final wording fair to you?'], [
    ['If you want to collect more specific observations over time', 'Positive data log'],
    ['If you want to name the strengths those actions reflect', 'Positive qualities inventory']
  ]);
  cognitive('Write the replay credits', 7, 'Could we explore what happens after a conversation stays in your mind?', [
    "Choose a mild social moment that stayed on your mind.",
    "Write down the details you actually remember.",
    "On a separate line, write the conclusions you added later.",
    "Circle one useful detail you want to carry forward.",
    "Pick a present activity to return to when the review feels complete."
  ], ['Which detail stayed in the replay, and which details disappeared?', 'What would make the review feel finished enough?'], [
    ['If you want to shorten repetitive reviewing afterwards', 'Post-event processing review'],
    ['If you want to notice more of the conversation as it happens', 'External attention training']
  ]);
  cognitive('Name the recurring episode', 5, 'If one familiar thought were an episode in a series, what title would you give it?', [
    "Choose a familiar, manageable thought that comes back often.",
    "Give the recurring thought a short title in your own words.",
    "Recall two everyday moments when that title would have fitted.",
    "Practise saying “There’s that episode again” using your title.",
    "Choose one thing in the room or task you want to attend to next."
  ], ['What do the two moments have in common?', 'How did using a title change the way you related to the thought?'], [
    ['If the title helped you recognise a recurring pattern', 'Naming a recurring story'],
    ['If you prefer a simple way to notice the words as they arise', 'Cognitive defusion']
  ]);
  cognitive('Build a pocket reminder', 7, 'Would a short reminder in your own words be useful during a difficult moment?', [
    "Choose a familiar situation and write the thought that usually appears.",
    "Recall one true detail you tend to forget in that moment.",
    "Turn that detail into a short reminder on paper or your phone.",
    "Read it aloud and replace any words you would never say.",
    "Choose where you would like the reminder to be available."
  ], ['Which words felt like your own?', 'When would you want the reminder available?'], [
    ['If you want a portable cue for a specific situation', 'Belief reminder card'],
    ['If the reminder feels unbelievable and you want to explore why', 'Core belief revision']
  ]);

  behavioural('Make the first move visible', 5, 'Could we find one very small way into a task you have been putting off?', [
    "Choose one ordinary task you are willing to approach.",
    "Describe the first movement another person could see you make.",
    "Put one item you need within reach, or name where you can find it.",
    "Try that first movement now or set a time to try it.",
    "Notice whether you would like to pause there or take one more step."
  ], ['What did you notice just before the first movement?', 'What would make beginning a little easier next time?'], [
    ['If a short time boundary makes starting feel possible', 'Five-minute start'],
    ['If the first action still contains too many jobs', 'Graded tasks']
  ]);
  behavioural('Plan around real life', 8, 'Would you like to see where an enjoyable activity could fit into an ordinary day?', [
    "Divide tomorrow into three or four time blocks.",
    "Fill in commitments, meals, travel and rest that already have a place.",
    "Choose one activity you would enjoy and estimate the time it needs.",
    "Mark an opening that fits your available energy as well as your time.",
    "Choose a smaller version you could use if the day changes."
  ], ['Which part of your day already feels full?', 'What makes the opening you chose realistic?'], [
    ['If you want to protect a specific activity in your week', 'Activity scheduling'],
    ['If fixed commitments and rest usually get squeezed out of plans', 'The unschedule']
  ]);
  behavioural('Yesterday in four stops', 7, 'Would you like to trace a few moments that shaped yesterday?', [
    "Draw four points along a line to represent yesterday.",
    "At each point, add the activity you remember doing.",
    "Note who was around and how involved you felt.",
    "Mark one shift in energy or interest between two points.",
    "Write down one feature of that moment you want to observe another day."
  ], ['What was happening around that change?', 'What would you like to pay attention to on another day?'], [
    ['If you want more examples before drawing conclusions', 'Activity monitoring'],
    ['If you want to repeat one activity that felt worthwhile', 'Doing more of what works']
  ]);
  behavioural('Predict the minutes', 8, 'Could we test how long one tiny everyday task really takes?', [
    "Choose a neutral task that takes a few minutes, such as arranging five items.",
    "Agree on what counts as starting and finishing.",
    "Write down your estimate before trying the task.",
    "Use a timer while you do it at your ordinary pace.",
    "Compare the times and note one detail to allow for in future estimates."
  ], ['What informed your estimate?', 'What allowance would make your next plan more realistic?'], [
    ['If you would like to calibrate estimates across a few tasks', 'Time estimation practice'],
    ['If deciding which task deserves the available time feels harder', 'Task prioritisation']
  ]);
  behavioural('Walk through the doorway', 6, 'Could we take a closer look at the moment a routine usually starts?', [
    "Choose a harmless routine, such as reaching for your phone after work.",
    "Describe or act out the thirty seconds before it starts.",
    "Point out the cue that makes the next movement easy.",
    "Try moving that cue or placing an alternative within reach.",
    "Walk through the moment again and notice what you reach for."
  ], ['What made the usual action easy to do?', 'How would you know the change suited you?'], [
    ['If adjusting the surroundings feels like a useful first step', 'Habit cue modification'],
    ['If you want to understand more of the sequence before changing it', 'Behaviour chain analysis']
  ]);
  behavioural('Rehearse the snag', 7, 'Would it help to practise one awkward moment in an upcoming plan?', [
    "Choose an upcoming everyday plan you want to carry out.",
    "Identify one likely snag and describe where it could happen.",
    "Decide on a short response you would be willing to try.",
    "Rehearse the response aloud or act it out.",
    "Change one word or movement that felt awkward and try again."
  ], ['Which part of the rehearsal felt usable?', 'What might you choose if that response is unavailable?'], [
    ['If rehearsing the difficult moment made the plan clearer', 'Cope ahead rehearsal'],
    ['If the obstacle needs a practical change or outside help', 'Problem solving']
  ]);
  behavioural('Make a practice ladder', 8, 'Is there a safe everyday skill you would like more practice with?', [
    "Choose a safe everyday skill you want to practise.",
    "Draw three rungs and put the easiest attempt on the first.",
    "Add two versions that gradually ask a little more of you.",
    "Pick the rung that fits your time and energy today.",
    "Describe what a completed attempt at that rung would look like."
  ], ['What makes one rung feel more manageable than another?', 'What would you want to notice after your attempt?'], [
    ['If the rungs need to be smaller or more specific', 'Graded tasks'],
    ['If regular achievable practice feels motivating', 'Building mastery']
  ]);
  behavioural('Try two ways in', 8, 'Would you like to compare two possible starting points for one task?', [
    "Pick a simple task, such as outlining a message.",
    "Choose two possible starts, such as speaking a sentence or jotting down words.",
    "Try the first for a minute and notice how much effort it takes.",
    "Try the second for the same time and notice your willingness to continue.",
    "Choose one feature to borrow the next time you begin."
  ], ['What differed between the two starts?', 'Which feature would you like to borrow for a future task?'], [
    ['If you want to test the pattern again before trusting it', 'Behavioural experiment'],
    ['If an easy start helped you move into a harder step', 'Behavioural momentum']
  ]);
  behavioural('Take apart a missed plan', 7, 'Would you like to look at one plan that nearly happened?', [
    "Choose a small plan you meant to carry out.",
    "Sketch the events leading up to the missed moment in order.",
    "Circle where a competing demand, missing resource or forgotten cue appeared.",
    "Choose one adjustment that would have helped at that point.",
    "Imagine a second attempt and decide whether the adjustment fits."
  ], ['What was going on at the point the plan changed?', 'What support would have mattered most right then?'], [
    ['If you want to identify exactly where follow-through became difficult', 'Missing-links analysis'],
    ['If you are ready to choose supports and make a fresh plan', 'Change planning']
  ]);
  behavioural('Design a fair finish line', 6, 'Could we define what would count as enough on a small task today?', [
    "Pick a task that tends to expand, such as tidying a desk.",
    "Choose the amount of time and energy you want to give it today.",
    "Describe one visible sign that the task is finished enough.",
    "Decide what you could leave for another day if new tasks appear.",
    "Choose something enjoyable or restful to do when you reach your stopping point."
  ], ['What makes the stopping point feel fair to you?', 'What might tempt you to move it once you get there?'], [
    ['If acknowledging completion helps you repeat the action', 'Positive reinforcement'],
    ['If an unwritten standard keeps stretching the task', 'Flexible rules']
  ]);
  window.sessionActivities.push(...activities);
})();
