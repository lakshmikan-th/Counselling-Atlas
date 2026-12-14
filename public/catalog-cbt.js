// Original illustrative cases. Links identify the guideline, manual, or worksheet for each skill.
(() => {
  const cci = 'https://www.cci.health.wa.gov.au/Resources/Looking-After-Yourself/';
  const refs = {
    perf: ['CCI · Perfectionism in Perspective, modules 4–8', cci + 'Perfectionism'],
    self: ['CCI · Improving Self-Esteem, modules 6–8', cci + 'Self-Esteem'],
    social: ['CCI · Stepping Out of Social Anxiety, modules 4–9', cci + 'Social-Anxiety'],
    worry: ['CCI · What? Me Worry!?, modules 5–9', cci + 'Worry-and-Rumination'],
    tree: ['NHS · Tackling your worries', 'https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/tackling-your-worries/'],
    nice: ['NICE CG159 · Individual CBT for adults with social anxiety, 1.3.13', 'https://www.nice.org.uk/guidance/cg159/resources/social-anxiety-disorder-recognition-assessment-and-treatment-pdf-35109639699397'],
    panic: ['CCI · When Panic Attacks, modules 2–6', cci + 'Panic'],
    guilt: ['Hampshire CAMHS · The Good Mental Health Handbook', 'https://hampshirecamhs.nhs.uk/wp-content/uploads/2020/06/The-good-mental-health-handbook.pdf'],
    delay: ['CCI · Put Off Procrastinating, modules 4–5', cci + 'Procrastination'],
    bdd: ['CCI · Building Body Acceptance, module 4', cci + 'Body-Dysmorphia'],
    health: ['CCI · Helping Health Anxiety, module 6', cci + 'Health-Anxiety'],
    erp: ['International OCD Foundation · ERP treatment guide', 'https://iocdf.org/about-ocd/ocd-treatment-guide/exposure-response-prevention/'],
    pain: ['US Department of Veterans Affairs · CBT for Chronic Pain therapist manual', 'https://www.va.gov/PAINMANAGEMENT/CBT_CP/docs/CBT-Chronic-Pain-Therapist-Manual_2025_508.pdf'],
    diary: ['CCI · Sleep diary worksheet', 'https://www.cci.health.wa.gov.au/-/media/CCI/Mental-Health-Professionals/Sleep/Sleep---Worksheets/Sleep-Worksheet---01---Sleep-Diary.pdf'],
    bfrb: ['TLC Foundation for BFRBs · Expert consensus treatment guidelines', 'https://www.bfrb.org/_files/ugd/000827_a96c7ba79e5c4aa989a2faddca757ff3.pdf'],
    sud: ['Yale / US Department of Veterans Affairs · YACS-II CBT guidelines', 'https://www.mirecc.va.gov/MIRECC/visn1/docs/products/Yale_Adherence_and_Competence_Scale_II_Guidelines.pdf'],
    reward: ['CDC · Using praise and rewards', 'https://www.cdc.gov/parenting-toddlers/responding-to-behavior/using-rewards.html']
  };
  const sequenceReferences = {
    "Flexible rules": [
        "CCI · Adjusting unhelpful rules and assumptions",
        "https://cci.health.wa.gov.au/~/media/CCI/Consumer-Modules/Perfectionism-in-Perspective/Perfectionism-in-Perspective---07---Adjusting-unhelpful-rules-and-assumptions.pdf"
    ],
    "Self-worth pie chart": [
        "CCI · Perfectionism in Perspective, module 8",
        "https://www.cci.health.wa.gov.au/resources/looking-after-yourself/perfectionism"
    ],
    "Costs and benefits of perfectionism": [
        "CCI · Perfectionism in Perspective, module 4",
        "https://www.cci.health.wa.gov.au/resources/looking-after-yourself/perfectionism"
    ],
    "Positive data log": [
        "CCI · Positive You Journal",
        "https://www.cci.health.wa.gov.au/resources/looking-after-yourself/self-esteem"
    ],
    "Positive qualities inventory": [
        "CCI · Positive Qualities Record",
        "https://www.cci.health.wa.gov.au/resources/looking-after-yourself/self-esteem"
    ],
    "Core belief revision": [
        "CCI · Adjusting Core Beliefs worksheet",
        "https://www.cci.health.wa.gov.au/resources/looking-after-yourself/self-esteem"
    ],
    "Downward arrow": [
        "CCI · Challenging core beliefs, module 8",
        "https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Stepping-out-of-Social-Anxiety/Stepping-out-of-Social-Anxiety---Module-8---Challenging-Core-Beliefs.pdf"
    ],
    "Decatastrophising": [
        "CCI · Thought diary for biased expectations",
        "https://www.cci.health.wa.gov.au/~/media/CCI/Mental-Health-Professionals/Self-Esteem/Self-Esteem---Worksheets/Self-Esteem-Worksheet---06---Thought-Diary-for-Biased-Expectations.pdf"
    ],
    "Testing beliefs about worry": [
        "CCI · Positive beliefs about worrying, module 6",
        "https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/What-Me-Worry/What-Me-Worry---06---Positive-Beliefs-About-Worrying.pdf"
    ],
    "Worry tree": [
        "NHS · Tackling your worries",
        "https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/self-help-cbt-techniques/tackling-your-worries/"
    ],
    "External attention training": [
        "OxCADAT · Cognitive therapy for social anxiety",
        "https://oxcadatresources.com/wp-content/uploads/2020/05/CT-for-Social-Anxiety_-Remote-Delivery-Guidance_v2-1.pdf"
    ],
    "Video feedback": [
        "OxCADAT · Cognitive therapy for social anxiety",
        "https://oxcadatresources.com/wp-content/uploads/2020/05/CT-for-Social-Anxiety_-Remote-Delivery-Guidance_v2-1.pdf"
    ],
    "Post-event processing review": [
        "OxCADAT · Cognitive therapy for adolescent social anxiety, post-event processing",
        "https://oxcadatresources.com/wp-content/uploads/2018/11/CT-SAD-A-MANUAL.pdf"
    ],
    "Panic cycle mapping": [
        "CCI · What keeps panic disorder going, module 2",
        "https://cci.health.wa.gov.au/~/media/CCI/Consumer-Modules/When-Panic-Attacks/When-Panic-Attacks---Module-2---What-Keeps-Panic-Disorder-Going.pdf"
    ],
    "Then-and-now discrimination": [
        "OxCADAT · Cognitive therapy for adolescent social anxiety, memory work",
        "https://oxcadatresources.com/wp-content/uploads/2018/11/CT-SAD-A-MANUAL.pdf"
    ],
    "Responsibility pie": [
        "Hampshire CAMHS · The Good Mental Health Handbook",
        "https://hampshirecamhs.nhs.uk/wp-content/uploads/2020/06/The-good-mental-health-handbook.pdf"
    ],
    "Challenging delay excuses": [
        "CCI · Dismissing procrastination excuses, module 4",
        "https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Put-Off-Procrastinating/Putting-Off-Procrastinating---04---Dismissing-Procrastination-Excuses.pdf"
    ],
    "Time estimation practice": [
        "CCI · Practical techniques to stop procrastination, module 5",
        "https://cci.health.wa.gov.au/~/media/CCI/Consumer-Modules/Put-Off-Procrastinating/Putting-Off-Procrastinating---05---Practical-Techniques-to-stop-Procrastination.pdf"
    ],
    "Belief reminder card": [
        "CCI · Challenging core beliefs, module 8",
        "https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Stepping-out-of-Social-Anxiety/Stepping-out-of-Social-Anxiety---Module-8---Challenging-Core-Beliefs.pdf"
    ],
    "Graded situational exposure": [
        "CCI · Behavioural experiment stepladders, module 4",
        "https://cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Stepping-out-of-Social-Anxiety/Stepping-out-of-Social-Anxiety---Module-4---Behavioural-Experiment-Stepladders.pdf"
    ],
    "Interoceptive exposure": [
        "CCI · Coping with physical alarms, module 4",
        "https://cci.health.wa.gov.au/~/media/CCI/Consumer-Modules/When-Panic-Attacks/When-Panic-Attacks---Module-4---Coping-with-Physical-Alarms.pdf"
    ],
    "Exposure and response prevention": [
        "International OCD Foundation · ERP treatment guide",
        "https://iocdf.org/about-ocd/ocd-treatment-guide/exposure-response-prevention/"
    ],
    "Dropping safety behaviours": [
        "CCI · Safety behaviours, module 5",
        "https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Stepping-out-of-Social-Anxiety/Stepping-out-of-Social-Anxiety---Module-5---Safety-Behaviours.pdf"
    ],
    "Uncertainty practice": [
        "CCI · Accepting uncertainty, module 9",
        "https://www.cci.health.wa.gov.au/~/media/CCI/Consumer-Modules/What-Me-Worry/What-Me-Worry---09---Accepting-Uncertainty.pdf"
    ],
    "Reducing reassurance seeking": [
        "CCI · Reducing checking and reassurance-seeking, module 6",
        "https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Helping-Health-Anxiety/Helping-Health-Anxiety---06---Reducing-Checking-and-Reassurance-Seeking.pdf"
    ],
    "Purposeful mirror use": [
        "CCI · Reducing checking and reassurance seeking, module 4",
        "https://www.cci.health.wa.gov.au/-/media/CCI/Consumer-Modules/Building-Body-Acceptance/Building-Body-Acceptance---04---Reducing-Checking-and-Reassurance-Seeking.pdf"
    ],
    "Sleep stimulus control": [
        "Talbot and colleagues · CBT for insomnia, stimulus control",
        "https://www.ptsd.va.gov/professional/articles/article-pdf/id42060.pdf"
    ],
    "Sleep diary": [
        "CCI · Sleep diary worksheet",
        "https://www.cci.health.wa.gov.au/-/media/CCI/Mental-Health-Professionals/Sleep/Sleep---Worksheets/Sleep-Worksheet---01---Sleep-Diary.pdf"
    ],
    "Time-based activity pacing": [
        "US Department of Veterans Affairs · Pacing activities",
        "https://www.va.gov/PAINMANAGEMENT/CBT_CP/docs/Brief_CBT-CP_Patient_Guidebook-4-13-2021.pdf"
    ],
    "Pain flare-up plan": [
        "US Department of Veterans Affairs · Pain flare management plan",
        "https://www.va.gov/WHOLEHEALTHLIBRARY/docs/Pain-Flare-Management-Plan.pdf"
    ],
    "Habit reversal training": [
        "TLC Foundation · Expert consensus treatment guidelines",
        "https://www.bfrb.org/_files/ugd/000827_a96c7ba79e5c4aa989a2faddca757ff3.pdf"
    ],
    "Habit cue modification": [
        "TLC Foundation · Expert consensus treatment guidelines, stimulus control",
        "https://www.bfrb.org/_files/ugd/000827_a96c7ba79e5c4aa989a2faddca757ff3.pdf"
    ],
    "Behavioural momentum": [
        "CCI · Practical techniques to stop procrastination, easiest-first option",
        "https://cci.health.wa.gov.au/~/media/CCI/Consumer-Modules/Put-Off-Procrastinating/Putting-Off-Procrastinating---05---Practical-Techniques-to-stop-Procrastination.pdf"
    ],
    "Reward chart": [
        "CDC · Six steps for creating a rewards programme",
        "https://www.cdc.gov/parenting-toddlers/responding-to-behavior/using-rewards.html"
    ],
    "Task prioritisation": [
        "CCI · Practical techniques to stop procrastination, priorities",
        "https://cci.health.wa.gov.au/~/media/CCI/Consumer-Modules/Put-Off-Procrastinating/Putting-Off-Procrastinating---05---Practical-Techniques-to-stop-Procrastination.pdf"
    ],
    "The unschedule": [
        "CCI · Practical techniques to stop procrastination, unschedule",
        "https://cci.health.wa.gov.au/~/media/CCI/Consumer-Modules/Put-Off-Procrastinating/Putting-Off-Procrastinating---05---Practical-Techniques-to-stop-Procrastination.pdf"
    ],
    "Functional analysis of use": [
        "SAMHSA · Brief interventions and brief therapies, CBT chapter",
        "https://library.samhsa.gov/sites/default/files/sma12-3952.pdf"
    ],
    "Seemingly irrelevant decisions": [
        "SAMHSA · Brief counseling for marijuana dependence",
        "https://library.samhsa.gov/sites/default/files/sma15-4211.pdf"
    ]
};
  const added = [];
  function entry(family,group,ref,name,summary,steps,prompt,example,check) {
    const [source,url] = refs[ref];
    const [sequenceSource,sequenceUrl] = sequenceReferences[name];
    added.push({name,family,group,source,url,sequenceSource,sequenceUrl,summary,steps,prompt,example,check});
  }
  const c = (group,...args) => entry('Cognitive',group,...args);
  const b = (group,...args) => entry('Behavioural',group,...args);

  c('Beliefs and assumptions','perf','Flexible rules',
    'Turn a rigid personal rule into a standard that allows for context.',
    [
      "Write the rule as it sounds in your head, including what you demand of yourself.",
      "Trace where you learned it and when it starts to govern your choices.",
      "Look for occasions when the rule falls short. Weigh what following it gives you against what it costs.",
      "Draft a standard with room for different situations. Check that the wording feels believable.",
      "Choose one action consistent with the revised rule and review what happened."
    ],
    'When might you give yourself an exception?','“I must always reply immediately” becomes “Urgent messages come first. Other replies can wait until lunch.”','Ask when the revised rule was usable and what still made it hard to follow.');

  c('Beliefs and assumptions','perf','Self-worth pie chart',
    'Draw how heavily different areas of life count towards self-evaluation.',
    [
      "List the things that influence how you feel about yourself.",
      "Draw a circle. Give each area a slice reflecting its influence today.",
      "Look at the space occupied by achievement. What gets squeezed when everything depends on that slice?",
      "Sketch how you would like the circle to look. Pick a neglected area that matters to you.",
      "Choose a specific activity in that area and give it time this week."
    ],
    'How much of the circle would you like your friendships to occupy?','A student gives grades most of the circle and chooses an evening with a friend.','Compare the two drawings and identify one action consistent with the preferred balance.');

  c('Beliefs and assumptions','self','Positive data log',
    'Collect everyday observations that a harsh view of yourself usually filters out.',
    [
      "Identify a quality you tend to overlook in yourself.",
      "Record a small event in which you did something consistent with that quality.",
      "Describe the observable action and name the quality it suggests to you.",
      "Repeat with events from other days. Review which qualities appear across more than one setting."
    ],
    'What would you have called that action if someone else had done it?','After noticing a colleague was left out, Arun invited them into the conversation and recorded it under consideration.','Ask which entry the client can acknowledge without immediately dismissing it.');

  c('Beliefs and assumptions','self','Core belief revision',
    'Develop a more accurate self-belief that can accommodate mixed life experiences.',
    [
      "Name the broad negative belief and rate how convincing it feels.",
      "Propose a fairer belief you could work toward and rate its credibility too.",
      "Examine the experiences you usually count as evidence for the old belief. Explore another way of understanding them.",
      "Look for experiences the old belief leaves out. Record evidence that fits the alternative.",
      "Plan a small way to act on the alternative and collect fresh observations.",
      "Review both ratings and adjust the wording to fit the evidence."
    ],
    'What belief could hold both the mistake and the times you managed well?','“I cannot learn” shifts to “I learn some things slowly and improve with practice.”','Repeat both conviction ratings using the same scale and discuss any change.');

  c('Beliefs and assumptions','social','Downward arrow',
    'Follow the meaning of a distressing thought to a possible underlying belief.',
    [
      "Choose a specific social moment and identify its most upsetting thought.",
      "Ask permission to explore what that thought would mean if it were true.",
      "Use the person’s own answer as the starting point for the next question about its meaning.",
      "Pause when a broader belief emerges or the person wants to stop. Check how closely your wording fits."
    ],
    'Suppose that were true. What would feel most difficult about it?','“They may disagree” leads to “I would seem foolish,” then “My opinion does not count.”','Check accuracy with the client and let them amend or reject the proposed belief.');

  c('Worry and interpretation','worry','Decatastrophising',
    'Consider both the likelihood of a feared setback and how it could be handled.',
    [
      "Write the situation, the feared prediction and the feeling it evokes.",
      "List observations that support the prediction and observations that point elsewhere.",
      "Imagine the worst plausible outcome and how you could cope with it.",
      "Consider a favourable outcome alongside the one the evidence makes most likely.",
      "Write a more balanced prediction and reassess how you feel about facing the situation."
    ],
    'If one part did go badly, what could you do next?','A missed presentation point might prompt one question. The speaker can refer to their notes.','Ask whether the client can name a plausible outcome and a feasible coping response.');

  c('Worry and interpretation','worry','Testing beliefs about worry',
    'Examine the belief that extended worrying is needed to stay prepared.',
    [
      "Name one claimed benefit of worrying and rate how strongly you believe it.",
      "Predict what would differ between days spent worrying more and days when you practise postponing worry.",
      "With the practitioner, agree how to compare these days and which observable outcome to track.",
      "Record what happened on each day, including useful actions that actually changed the outcome.",
      "Compare both predictions with the record and rate your belief again."
    ],
    'Which part of that afternoon actually helped you prepare?','Writing directions helped a traveller. Replaying possible delays added no further action.','Compare the work completed with the time spent worrying in the next example.');

  c('Worry and interpretation','tree','Worry tree',
    'Sort a concern according to whether a practical action is available.',
    [
      "Write down one concern clearly enough to examine on its own.",
      "Ask whether there is a practical action within your control.",
      "If action is possible now, choose what to do and take that step. If it must wait, plan when and how you will do it.",
      "If there is no action available, acknowledge the uncertainty and gently return attention to the present.",
      "If the worry resurfaces, recall the decision or revisit the plan when new information appears."
    ],
    'Which part of this could you act on today?','“Did my form arrive?” leads to checking the receipt. The selection outcome remains uncertain.','Check whether each worry reviewed ends with one clear decision.');

  c('Attention and self-image','nice','External attention training',
    'Practise attending to the conversation when self-monitoring takes over.',
    [
      "Identify something you monitor about yourself during conversation.",
      "Try a brief conversation and notice what happens to your attention.",
      "In another exchange, actively follow the speaker’s meaning. Notice a detail you would like to ask about.",
      "Compare your recall and involvement across the two exchanges.",
      "Choose an everyday conversation in which to practise this shift."
    ],
    'What detail did you hear when you followed their story?','A trainee shifts attention from the sound of their own voice to a client’s explanation of missing class.','Ask for one newly noticed detail and whether it informed the next response.');

  c('Attention and self-image','nice','Video feedback',
    'Compare a predicted social impression with observable features in a recording.',
    [
      "Agree on informed consent, who can view the clip, storage and deletion. Record a brief agreed interaction.",
      "Before playback, specify what the feared impression would look or sound like. Estimate how noticeable it will be.",
      "Prepare to view the whole exchange as if the person on screen were unfamiliar.",
      "Watch the recording together. Locate concrete evidence relevant to each prediction.",
      "Compare what appeared with the original image and record what the client learned. Follow the agreed retention plan."
    ],
    'Which part of the clip would show us what you predicted?','Someone expects a long silence. The recording shows a short pause before the reply.','Review the original prediction and delete or retain the recording as agreed.');

  c('Attention and self-image','nice','Post-event processing review',
    'Examine the critical replay that can follow an ordinary social encounter.',
    [
      "Recall a recent interaction that continued to occupy your attention afterwards.",
      "Describe the replay, how long it went on and how you felt before and after it.",
      "Examine whether the replay drew mainly on your anxious feelings, an image of yourself or what others actually did.",
      "Identify one conclusion grounded in the interaction. Agree how to recognise and step away from the next prolonged replay."
    ],
    'Which part did you observe, and which part appeared during the replay?','After a seminar, a student repeatedly imagines others rolling their eyes. They recall one person looking down at notes.','Ask whether the client could recognise the next replay and disengage from it.');

  c('Worry and interpretation','panic','Panic cycle mapping',
    'Map how interpretation and bodily sensations can amplify a familiar panic episode.',
    [
      "Choose a familiar episode already assessed as panic. Arrange medical assessment for new or unexplained symptoms.",
      "Start the map with the trigger and the first changes in your body or anxiety.",
      "Write the meaning you gave those sensations and how that meaning affected your fear.",
      "Add what you did to escape, avoid or feel protected at the time.",
      "Trace how those responses affected the next moment and future fears. Check the map against your experience."
    ],
    'What did that first sensation mean to you at the time?','An assessed racing heartbeat was read as imminent collapse. Fear increased and the person rushed outside.','Invite the client to explain their own cycle and point to one link they recognise.');

  c('Attention and self-image','nice','Then-and-now discrimination',
    'Identify differences between a past social humiliation and a present situation it colours.',
    [
      "With a trained practitioner, agree to explore a current social cue that brings an old experience to mind.",
      "Identify what feels similar and the meaning the old experience brings into the present.",
      "List observable differences between the earlier setting and the present one, including people, resources and available choices.",
      "Rehearse noticing a present-day difference when the cue occurs. Check whether it changes your reading of this situation."
    ],
    'What tells you that this group is different from the one in that memory?','A manager’s question evokes classroom teasing. The client notices the manager listens and gives time to respond.','Ask which present-day difference the client could notice while responding.');

  c('Beliefs and assumptions','perf','Costs and benefits of perfectionism',
    'Examine what striving for a demanding standard gives and costs the client.',
    [
      "Pick a standard and describe what you actually do to meet it.",
      "Record what you gain from keeping the standard as it is.",
      "Record its costs, including effects on time, relationships and enjoyment.",
      "Imagine changing the standard. Write what you might gain and what you fear losing.",
      "Compare the four lists and decide whether there is a change you want to try."
    ],
    'What does the third round of proofreading add, and what does it cost?','A writer values accuracy but loses an evening to repeated low-impact edits.','Check which trade-off the client chooses and whether the decision feels like their own.');

  c('Worry and interpretation','guilt','Responsibility pie',
    'Estimate the contribution of several causes when a client takes all the blame.',
    [
      "Choose a specific shared outcome and estimate the share of responsibility you initially give yourself.",
      "Identify other people, circumstances and chance events that contributed.",
      "Allocate a share to each contributor, leaving your own share until last. Draw the slices so they total 100 percent.",
      "Compare the diagram with the initial estimate. Discuss which action, if any, follows from your actual contribution."
    ],
    'What else had to happen for this outcome to occur?','A late group submission followed a server outage, two missing files and one late reminder.','Compare the two estimates and identify what the client can realistically repair.');

  c('Beliefs and assumptions','self','Positive qualities inventory',
    'Identify personal qualities that disappear behind a one-sided self-description.',
    [
      "Think of things you have managed, compliments you have received or ways you have helped someone.",
      "List the qualities those memories suggest, including ordinary everyday strengths.",
      "Beside each quality, record a specific occasion when you showed it.",
      "Revisit your examples when it is hard to recall anything positive. Add new qualities as they become apparent."
    ],
    'When did someone last rely on you for something small?','“Patient” feels believable after the client recalls showing a neighbour how to use a phone.','Check whether the client can give one concrete example for each retained quality.');

  c('Starting tasks','delay','Challenging delay excuses',
    'Examine a familiar justification for postponing a task.',
    [
      "Capture the phrase you use when deciding to postpone a task.",
      "Separate the true observation in the phrase from the conclusion that delaying is best.",
      "Test that conclusion against previous occasions when you waited.",
      "Build a different conclusion that honours the same facts and makes a small start possible. Try it at the next opportunity."
    ],
    'What tends to happen on the days you wait to feel ready?','“I write better under pressure” becomes “A rough paragraph now gives me something to revise.”','At follow-up, ask whether the reply helped the client begin on one occasion.');

  c('Starting tasks','delay','Time estimation practice',
    'Compare a forecast of task duration with the time it actually takes.',
    [
      "Break one pending task into observable parts.",
      "Estimate the time each part will take before beginning.",
      "Measure how long the parts take in ordinary conditions.",
      "Compare estimate with actual time and use what you learned when setting aside the next work period."
    ],
    'What part of the task did your estimate leave out?','A form expected to take ten minutes took twenty because locating two attachments took time.','Compare the next estimate with actual duration and adjust the plan.');

  c('Beliefs and assumptions','social','Belief reminder card',
    'Make a personally credible balanced belief easy to retrieve when the old belief is activated.',
    [
      "Choose a balanced belief you and the practitioner have already explored.",
      "Collect a few specific experiences that make that belief credible.",
      "Write the belief and its strongest evidence on a small, accessible card.",
      "When the old belief is triggered, read the card and consider which evidence applies to this situation."
    ],
    'Which actual experience would make this line believable on a difficult day?','Before speaking, Maya reads “I can contribute even when nervous” beside a reminder of last week’s useful question.','Ask whether the card was accessible and credible at the point it was needed.');

  b('Approaching feared situations','social','Graded situational exposure',
    'Practise approaching a feared, objectively safe situation in agreed stages.',
    [
      "Agree on a meaningful activity that anxiety has limited. Choose situations that are objectively safe.",
      "Build a ladder of approaches, varying details such as who is present or how long you participate.",
      "Select a willing starting point. State what you expect to happen and what would count as evidence.",
      "Carry out the agreed experiment and record what someone could have observed.",
      "Compare the result with the prediction. Decide together whether to repeat, adapt or try another rung."
    ],
    'Which step stretches you enough to learn something and still feels like your choice?','A student asks a familiar tutor one question before trying a question in a small seminar.','Check whether the person approached the situation and what happened to the prediction.');

  b('Approaching feared situations','panic','Interoceptive exposure',
    'Explore feared bodily sensations within a clinician-led panic treatment plan.',
    [
      "A trained clinician assesses health risks and suitability and clarifies any symptoms requiring medical review.",
      "Together identify a familiar feared sensation, its predicted consequence and a suitable supervised exercise.",
      "Agree on consent, safety requirements and stop criteria before attempting the exercise.",
      "During agreed practice, notice the sensations and the outcome relevant to the prediction.",
      "Review what occurred, what was learned and whether any further practice is appropriate."
    ],
    'What do you predict this familiar sensation will lead to?','Following medical screening, a client and clinician compare a predicted loss of control with what occurred during supervised practice.','Record the prediction, observed outcome and any change in interpretation before considering repetition.');

  b('Approaching feared situations','erp','Exposure and response prevention',
    'Approach an agreed OCD trigger while practising leaving the associated compulsion undone.',
    [
      "With an ERP-trained clinician, map obsessions, rituals and avoidance. Discuss how the cycle works.",
      "Build a collaborative list of triggers and choose an acceptable starting point consistent with real-world safety.",
      "Plan the exposure and specify which overt or mental ritual the client will practise leaving undone.",
      "Approach the agreed trigger with coaching. Continue response prevention during and after the exercise.",
      "Discuss how the client managed uncertainty and agree on between-session practice and the next review."
    ],
    'What would finishing this task look like if the ritual did not decide the endpoint?','The client sends a routine message after normal proofreading and leaves repeated ritual rereading undone.','Record which response was resisted and what the client learned, even if anxiety remained.');

  b('Approaching feared situations','social','Dropping safety behaviours',
    'Explore what happens when an unnecessary protective habit is reduced.',
    [
      "Identify what you do in social situations specifically to prevent an embarrassment you fear.",
      "Choose one unnecessary protective habit and predict what someone would notice if you dropped it.",
      "Agree where and how to try the experiment in an ordinary safe interaction.",
      "Drop the habit as agreed and record what actually happened.",
      "Compare outcome with prediction and decide what you want to test next."
    ],
    'What are you doing to prevent something going wrong in this conversation?','Instead of silently scripting every reply, a client says one spontaneous sentence to a familiar colleague.','Check whether the habit was reduced and what the other person actually did.');

  b('Approaching feared situations','worry','Uncertainty practice',
    'Make an ordinary low-stakes decision while leaving some uncertainty unresolved.',
    [
      "Notice a moment when you are trying to remove all uncertainty.",
      "Name what you are seeking, such as a guarantee about a small decision.",
      "Acknowledge the discomfort and choose to leave the outstanding question open.",
      "Return to the current task using a sight, sound or physical sensation as an anchor. Practise again when the urge returns."
    ],
    'What would be enough information for this small decision?','A student chooses one of two notebooks without reading another set of reviews.','Ask whether the decision was completed and how the person responded to remaining doubt.');

  b('Approaching feared situations','health','Reducing reassurance seeking',
    'Change one repetitive reassurance request that provides only short-lived relief.',
    [
      "Describe the repeated reassurance, how often it happens and how long relief lasts.",
      "Clarify appropriate medical follow-up with the care team. Select an unnecessary repetition to change.",
      "Agree whether to delay, reduce or omit that response and predict the consequences.",
      "Try the change while maintaining agreed healthcare guidance and record what follows.",
      "Review relief, time and day-to-day functioning. Use the result to choose the next adjustment."
    ],
    'How long does reassurance from this repeated question tend to last?','After medical review of a familiar concern, a client skips asking a relative the same question for the third time.','Record requests made, urges managed and any genuine new concern requiring assessment.');

  b('Attention and self-image','bdd','Purposeful mirror use',
    'Use a mirror for a practical task while reducing repeated scrutiny of a feature.',
    [
      "Decide what practical task requires the mirror and when that task will be complete.",
      "Use an ordinary mirror and stand a distance appropriate for that purpose.",
      "Take in the whole reflection and describe it neutrally, allowing attention to move beyond any single feature.",
      "Finish the task and leave the mirror. Use what happened to refine the next planned practice."
    ],
    'What would tell you that the mirror has done its job for this morning?','A client checks that a collar sits comfortably and leaves for class without inspecting it from several angles.','Review whether the client completed the practical task and exited at the agreed endpoint.');

  b('Sleep and pacing','pain','Sleep stimulus control',
    'Rebuild the association between bed and sleep as part of an individualised sleep plan.',
    [
      "Agree with the clinician on a safe plan, including adaptations for mobility, falls risk and caregiving.",
      "Reserve bed for sleep and intimacy. Take other waking activities to an appropriate place.",
      "Go to bed when sleepy.",
      "If unable to sleep, use the agreed safe alternative and engage in a quiet activity.",
      "Return when sleepy, repeating the arrangement as needed. Keep the agreed rising time each morning."
    ],
    'What quiet activity could you safely use while sleepiness returns?','Someone who debates work problems in bed switches to a dimly lit chair and reads until sleepy.','Review a sleep diary for time awake in bed, daytime functioning and practical barriers.');

  b('Sleep and pacing','diary','Sleep diary',
    'Track estimated sleep and daytime experiences to inform a clinical discussion.',
    [
      "Record the date and estimate the previous night’s sleep each morning. Avoid watching the clock overnight.",
      "Note when you went to bed and how long it seemed to take to fall asleep.",
      "Estimate how often you woke, time awake during the night, final waking and getting-up time.",
      "Record naps and the other daily factors listed on the diary. Repeat across the week and review patterns together."
    ],
    'Which nights looked different, and what else was happening on those days?','A client notices that late shifts coincide with later sleep onset in three entries.','Check whether the recorded pattern supports the client’s initial impression.');

  b('Sleep and pacing','pain','Time-based activity pacing',
    'Balance activity and planned pauses within a chronic-pain care plan.',
    [
      "Choose a meaningful activity that tends to alternate between overdoing it and avoiding it.",
      "Agree on a repeatable period of activity within your clinician’s guidance and a planned recovery interval.",
      "Use a timer or another cue to switch at the agreed point, including on days when you feel able to do more.",
      "Repeat the pattern and track how it affects your ability to participate through the day.",
      "Review the record before adjusting activity time or rest intervals."
    ],
    'What pace could you repeat on an ordinary day?','A client divides folding laundry into short sessions so the task fits within their agreed limits.','Track completed activity and later effects, then discuss whether the pattern was sustainable.');

  b('Sleep and pacing','pain','Pain flare-up plan',
    'Prepare a practical response for a familiar flare within an established pain plan.',
    [
      "Describe familiar triggers and signs of a flare. Agree which new or unusual changes warrant medical advice.",
      "List coping approaches that have helped during previous flares and are consistent with your care plan.",
      "Choose manageable activities, practical adjustments and people you could ask for support.",
      "Write down the plan somewhere accessible. Review it with the care team and revise it after use."
    ],
    'During a previous familiar flare, what helped you return to your routine?','A client plans lighter household tasks and a check-in with their care team if the pattern changes.','At the next review, ask which actions were accessible during the flare and revise the plan.');

  b('Habit change','bfrb','Habit reversal training',
    'Pair recognition of a repetitive habit with a safe, physically incompatible response.',
    [
      "With the clinician, map a recent pulling or picking episode in detail, including setting, sensations and movements.",
      "Practise noticing an early cue before the full habit unfolds.",
      "Choose a comfortable competing action that physically prevents the habit while it is being performed.",
      "Rehearse the alternative and use it when an early cue appears.",
      "If the client wishes, teach a support person how to encourage practice in an agreed, respectful way."
    ],
    'What is the first movement you can recognise before the habit is underway?','A client notices a hand travelling towards the hair and gently rests both palms on their thighs.','Record occasions when the early cue was noticed and the alternative response was attempted.');

  b('Habit change','bfrb','Habit cue modification',
    'Alter environmental triggers that make an unwanted repetitive habit easier.',
    [
      "Record where and when the habit happens and which objects or conditions make it easier.",
      "Identify one feature of that situation you can realistically change.",
      "Plan an environmental adjustment that interrupts the usual sequence while keeping ordinary activities accessible.",
      "Try it in that setting and review whether the cue, opportunity or response changed."
    ],
    'What in this setting makes the habit especially easy to slip into?','Someone who repeatedly reaches for tweezers while studying stores them outside the study area.','Compare opportunities for the habit before and after the change.');

  b('Starting tasks','delay','Behavioural momentum',
    'Use a brief, manageable starting task to build movement into a harder one.',
    [
      "Identify the task you want to start and divide it into workable pieces.",
      "Select an easier piece that genuinely contributes to the task.",
      "Do that piece and mark what has been accomplished.",
      "Use the opening to tackle another piece. Check whether the initial action helped you engage with the intended work."
    ],
    'What easy action would bring the harder task within reach?','A student opens the report, writes its title, then drafts the first finding before organising other files.','Check whether the starter led into the target task or became another detour.');

  b('Habit change','reward','Reward chart',
    'In parent coaching, make reinforcement for a specific age-appropriate behaviour predictable.',
    [
      "Choose an observable action within the child’s ability and describe it positively.",
      "Pick an immediately available reward that interests the child.",
      "Create a simple chart using words or pictures the child recognises.",
      "Show the child exactly which action earns the reward and how the chart works.",
      "Notice the action, name what the child did and give the reward promptly. Keep already-earned rewards on the chart.",
      "Once the behaviour is familiar, gradually fade the chart or agree on a new target."
    ],
    'What exactly will the child do that earns the sticker?','A young child puts shoes in the basket and adds a sticker with their caregiver.','Review how often the target occurred and whether the marker followed it promptly.');

  b('Starting tasks','delay','Task prioritisation',
    'Choose where to begin when many unfinished tasks compete for attention.',
    [
      "Write down the tasks that are competing for time.",
      "Separate large tasks into pieces you could act on.",
      "Rank what matters most, considering urgency and importance.",
      "Choose an actual starting task and estimate the time you need to make progress."
    ],
    'Which task would matter most if only one could move today?','Submitting an application due today comes before reorganising notes for next month.','Check whether the chosen priority received time before lower-priority tasks.');

  b('Starting tasks','delay','The unschedule',
    'Identify genuine work opportunities by recording existing commitments and leisure first.',
    [
      "Start with a blank weekly grid. Enter fixed commitments such as sleep, travel and work.",
      "Protect other planned activities, including rest and leisure, so the grid shows the time genuinely available.",
      "Choose a free period when it arrives and begin a manageable piece of the task.",
      "After working, mark the time actually spent. Use the week’s record to plan more realistically."
    ],
    'Once the existing commitments are visible, where is there actually room?','A commuter sees that Tuesday lunchtime suits a reading task better than a tightly packed evening.','Compare the predicted space with what was available and revise the next week.');

  b('Habit change','sud','Functional analysis of use',
    'Examine the triggers and consequences of one episode of substance use.',
    [
      "With consent, choose one specific recent episode to understand.",
      "Reconstruct the setting, people, thoughts and feelings immediately before use.",
      "Describe what the person did, including the point at which the decision became harder to change.",
      "Explore the immediate payoff and later costs from the person’s perspective.",
      "Locate a point where an alternative response or support might serve the same need. Rehearse how to use it."
    ],
    'What did using seem to offer at that particular moment?','A client links an isolated evening with a wish to switch off and identifies a call that could offer company.','Review whether the proposed alternative addressed the function the client identified.');

  b('Habit change','sud','Seemingly irrelevant decisions',
    'Trace everyday choices that move someone closer to a high-risk situation.',
    [
      "Start from a recent high-risk situation and trace the small choices that led there.",
      "Identify a decision that seemed unrelated to use at the time.",
      "Examine what made that choice attractive and what risk it introduced.",
      "Generate another realistic choice, compare its consequences and rehearse recognising that decision point next time."
    ],
    'Which earlier choice would give you more room to change course?','A person notices that choosing a particular route home takes them past a regular buying location and plans an alternative.','Ask which early decision the client noticed in real time and what followed.');

  window.techniques.push(...added);
})();
