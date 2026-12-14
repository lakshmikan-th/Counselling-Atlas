// Original practice examples. Each record points to a public description of its exercise.
(() => {
  const references = {
    anchor: ["Russ Harris · FACE COVID, dropping anchor", "https://www.actmindfully.com.au/wp-content/uploads/2020/03/FACE-COVID-eBook-by-Russ-Harris-March-2020.pdf"],
    leaves: ["VA National Center for PTSD · Leaves on the Stream", "https://www.ptsd.va.gov/PTSD/gethelp/captions/Track03_LeavesOnTheStream.pdf"],
    zettle: ["Robert Zettle · Complete ACT protocol", "https://contextualscience.org/sites/default/files/Zettle%20COMPLETE%20ACT.pdf"],
    magt: ["Mindfulness and acceptance-based group treatment · Values and goals and control strategies worksheets", "https://contextualscience.org/sites/default/files/Mindfulness%20and%20Acceptance-based%20Group%20Treatment%20for%20Social%20Anxiety%20Disorder-%20A%20Treatment%20Manual_0.pdf"],
    lemon: ["US Department of Veterans Affairs · Shared Decision-Making Toolkit, ACT lemon exercise", "https://www.mirecc.va.gov/MIRECC/visn19/treatmentworksforvets/docs/EBP_SDM_Toolkit_for_MH_Providers.pdf"],
    whole: ["VA Whole Health · Mindful awareness in daily living", "https://www.va.gov/WHOLEHEALTHLIBRARY/docs/Mindful-Awareness-Practice-in-Daily-Living.pdf"],
    mountain: ["VA · ACT Veteran Manual, Mountain Meditation", "https://www.mirecc.va.gov/VISN16/docs/act-for-ptsd-patient-manual.pdf"],
    kind: ["VA National Center for PTSD · Kindness Meditation", "https://www.ptsd.va.gov/gethelp/captions/Track04_KindnessMeditation.pdf"],
    msc: ["Germer and Neff · Mindful Self-Compassion, giving and receiving meditation", "https://self-compassion.org/wp-content/uploads/2019/09/Germer2019.pdf"],
    bulls: ["Russ Harris · Bull’s Eye worksheet, adapted from Tobias Lundgren", "https://www.actmindfully.com.au/wp-content/uploads/2018/06/2018_COMPLETE_WORKSHEETS_FOR_RUSS_HARRIS_BOOKS.pdf"],
    speeches: ["Russ Harris · Clarifying Values, birthday speeches", "https://www.actmindfully.com.au/upimages/Clarifying_Values_Summary.pdf"],
    rope: ["ACBS · Self-help ACT manual, giving up the struggle", "https://contextualscience.org/sites/default/files/Self-Help%20ACT%20Manual%20for%20Anxiety%20%26%20Depression.pdf"],
    switches: ["Russ Harris · Embracing Your Demons, struggle switch metaphor", "https://www.actmindfully.com.au/wp-content/uploads/2018/01/Dr_Russ_Harris_-_A_Non-technical_Overview_of_ACT.pdf"],
    cup: ["ACBS · Evaluation versus Description, bad cup metaphor", "https://contextualscience.org/de/act_book_summary_pages_168_174"],
    scene: ["VA Whole Health · Surroundings mindful awareness exercise", "https://www.va.gov/WHOLEHEALTHLIBRARY/docs/Surroundings-Skill-Building-Course-Script-9-5-18.pdf"],
    friendScript: ["Chris Germer · Compassionate friend practice script", "https://chrisgermer.com/wp-content/uploads/2020/11/MSC-Compassionate-Friend.pdf"],
    labels: ["Insight Meditation Center · Mental noting", "https://www.insightmeditationcenter.org/books-articles/mental-noting/"],
    comfort: ["Center for Mindful Self-Compassion · Soften, soothe, allow", "https://centerformsc.org/blogs/news/10-self-compassion-practices-for-times-of-war-and-trauma"],
    chess: ["ACBS · Chessboard metaphor demonstration", "https://contextualscience.org/chessboard_metaphor"],
    hands: ['Russ Harris · Hands as Thoughts and Feelings', 'https://www.actmindfully.com.au/upimages/Hands_as_Thoughts_and_Feelings_Exercise.pdf'],
    naming: ['Russ Harris · Introductory ACT workshop, naming the story', 'https://www.actmindfully.com.au/upimages/March_2014_-_Intro_ACT_Handout_for_workshop_-_R_Harris.pdf'],
    choice: ['Russ Harris · Choice Point 2.0', 'https://www.actmindfully.com.au/wp-content/uploads/2018/10/Choice-Point-2.0-An-Overview-Russ-Harris-Updated-October-2018.pdf'],
    harris: ['Russ Harris · ACT practice materials', 'https://www.actmindfully.com.au/trauma-focused-act-tfact-workshop-materials/'],
    films: ['Russ Harris · ACT animations', 'https://www.actmindfully.com.au/free-stuff/free-videos/'],
    birthday: ['Moreira-de-Oliveira and colleagues · ACT group protocol', 'https://contextualscience.org/sites/default/files/2024-07/Protocol%20for%20Online%20Group%20ACT%20and%20EPR%20Therapy%20for%20OCD%20in%20the%20Brazilian%20Context%20Maria%20Eduarda%20Ismerio%20Moreira%20de%20Oliveira.pdf'],
    acbs: ['ACBS · ACT clinical resources', 'https://contextualscience.org/da/book/export/html/17'],
    scales: ['ACBS · Two scales metaphor', 'https://contextualscience.org/da/book/export/html/70'],
    bus: ['ACBS · ACT on Your Recovery manual', 'https://contextualscience.org/sites/default/files/ACT%20on%20Your%20Recovery%20Manual%202017.pdf'],
    chocolate: ['ACBS · ACT exercises and metaphors', 'https://contextualscience.org/book/export/html/10'],
    va: ['VA Salt Lake City · Mindfulness practices', 'https://www.va.gov/salt-lake-city-health-care/programs/mindfulness-meditation-exercises/'],
    walk: ['VA · Mindful walking guide', 'https://mirecc.va.gov/MIRECC/visn16/docs/Walking-to-Wellness-Mindful-Walking-Guide.pdf'],
    eat: ['VA · Caregiver mindfulness workbook', 'https://www.caregiver.va.gov/CAREGIVER/pdfs/DailyAttentionDiary/Caregiver_Workbook_V3_Module_1.pdf'],
    sound: ['VA Whole Health · Mindfulness of sounds', 'https://www.va.gov/wholehealthlibrary/passport/chapter-12.asp'],
    oxford: ['Oxford Mindfulness Centre · Three-step breathing space', 'https://www.oxfordmindfulness.org/app/uploads/2020/06/27527-OMC-Module-4-Training-Book_2.pdf'],
    movement: ['Oxford Mindfulness · Mindful movement', 'https://oxfordmindfulness.org/podcasts/mindful-movement-with-sarah-silverton-part-2'],
    image: ['VA Whole Health · Guided imagery', 'https://www.va.gov/WHOLEHEALTHLIBRARY/tools/Guided-Imagery.asp'],
    touch: ['Kristin Neff · Supportive touch', 'https://self-compassion.org/exercises/exercise-4-supportive-touch/'],
    journal: ['Kristin Neff · Self-compassion journal', 'https://self-compassion.org/exercises/exercise-6-self-compassion-journal/'],
    friend: ['Kristin Neff · Compassionate friend', 'https://self-compassion.org/practices/compassionate-friend-2/'],
    giving: ['Kristin Neff · Giving and receiving compassion', 'https://self-compassion.org/practices/giving-and-receiving-compassion-2/'],
    noting: ['Kristin Neff · Noting practice', 'https://self-compassion.org/practices/noting-practice-2/'],
    soften: ['Kristin Neff · Soften, soothe, allow', 'https://self-compassion.org/practices/soften-soothe-allow-working-with-difficult-emotions/'],
    motive: ['Kristin Neff · Identifying what we really want', 'https://self-compassion.org/exercises/exercise-7-identifying-what-we-really-want/'],
    good: ['UC Berkeley · Three good things', 'https://ggia.berkeley.edu/practice/three-good-things'],
    savor: ['UC Berkeley · Savoring walk', 'https://ggia.berkeley.edu/practice/savoring_walk'],
    future: ['UC Berkeley · Best possible self', 'https://ggia.berkeley.edu/practice/practice_as_pdf/best_possible_self']
  };
  function add(name, family, group, ref, summary, steps, prompt, example, check) {
    const [source, url] = references[ref];
    const technique = {name, family, group, source, url, summary, steps, prompt, example, check};
    technique.sequenceSource = source;
    technique.sequenceUrl = url;
    window.techniques.push(technique);
  }
  add('Choice point','Values','Values in action','choice','Draw the different directions a single choice can take.',[
    "Draw a fork on paper. At its base, describe a recent situation where the client had a choice of responses.",
    "Add thoughts, feelings or urges that showed up at that moment. Ask what tends to catch their attention.",
    "On one arm, record actions the client sees as taking them away from the life they want. Include what they actually do when caught up in those experiences.",
    "On the other arm, record actions they consider important, even when the feeling stays. Let the client decide which direction an action represents.",
    "Identify a skill, personal strength or source of support that could help them choose one of those actions at the next choice point."],
    'Which direction would you choose if both options were possible?',
    'After a disagreement, walking away for ten minutes might support kindness if the person returns to talk.',
    'Have the client name one observable move and when they could try it.');
  add('Values and goals','Values','Values in action','magt','Separate an ongoing quality of action from an outcome with a finish line.',[
    "Choose one area of life, such as friendship, study or family.",
    "Describe the quality you want to bring to your behaviour in that area. Write it in your own words.",
    "Identify a longer-term result that would express that quality. Imagine what you might be doing a year from now.",
    "Choose a nearer goal that points in the same direction. Check that you can recognise when you have taken that step."],
    'While the result is uncertain, how do you want to show up?',
    'Getting a job is a goal. Curiosity can show up today in one question asked at an interview.',
    'Can the person give an example of the value that is available today?');
  add('Values bull’s-eye','Values','Values in action','bulls','Map how closely recent actions reflected personally chosen values.',[
    "Divide a target into four areas for work or learning, relationships, leisure, and health or personal growth.",
    "For each area, write a quality you want to express in your behaviour. Describe what matters in your own terms.",
    "Review how you have actually been living in each area. Place one mark in each quarter, closer to the centre where your actions reflect the value more consistently.",
    "Look at all four marks. Describe what each one means to you and which area you would like to discuss."],
    'What small act would move this mark closer to the centre?',
    'A student marks friendship far from the centre and chooses to invite a friend for tea.',
    'Revisit one mark next week and ask what action informed the new position.');
  add('Future birthday tribute','Values','Values in action','speeches','Use an imagined future birthday to discover qualities the person wants to embody.',[
    "Choose a future birthday or celebration you would like to imagine.",
    "Picture three people who know you speaking at the event. For each, imagine what you would love to hear about what you stood for or meant to them.",
    "Write a phrase from each tribute. Ask what these phrases reveal about how you want to live today."],
    'What would you most like that person to have noticed?',
    '“She made time for us” points to being present. The client chooses to put their phone away at dinner.',
    'Ask the person to put the quality into their own words and give one example.');
  add('Workability review','Values','Values in action','magt','Examine what an existing coping strategy delivers over two time horizons.',[
    "Choose one recurring difficulty, such as anxiety during a conversation. List the things you have tried to control or avoid it.",
    "For each response, describe how well it worked in the moment. Record any immediate relief or other benefit.",
    "Look again over a longer period. What happened to the anxiety, your activities and the relationships that matter to you?",
    "Compare the two columns together. Decide which responses have served you and which you might approach differently."],
    'How did that work that evening? How has it worked over the month?',
    'Repeatedly rewriting a message brings brief relief but leaves important invitations unanswered.',
    'Agree what the person will observe when they next have a choice.');
  add('Polygraph metaphor','Emotional','Willingness','zettle','Explore what happens when calmness becomes a performance demand.',[
    "With permission, imagine a sensor that detects every sign of nervousness. Keep the scenario low-stakes.",
    "Imagine being instructed to remain perfectly calm for a reading. Notice the effect of monitoring yourself for any sign of anxiety.",
    "Discuss where a similar demand appears in daily life. Explore what the person could choose to do while nervousness is present."],
    'If being calm were optional, what could you focus on doing?',
    'An interviewee shifts from monitoring their heartbeat to listening for the interviewer’s actual question.',
    'Can the person identify one task they control directly?');
  add('Two willingness scales','Emotional','Willingness','zettle','Rate discomfort separately from readiness to take a chosen action alongside it.',[
    "Choose one uncomfortable experience and draw a scale showing how intense it feels at this moment.",
    "On a second scale, mark how open you are to having that experience while doing something important to you.",
    "Recall a time you tried hard to turn down the first scale. What happened to your willingness then?",
    "Explore whether you can choose greater openness even while discomfort stays high. Identify one voluntary action that choice would make possible."],
    'How willing are you to take this step with the feeling as it is?',
    'Anxiety is eight and willingness is six for staying at a meeting long enough to ask one question.',
    'Ask whether the two ratings moved independently.');
  add('Dropping the rope','Emotional','Willingness','rope','Use an imagined tug-of-war to notice the effort spent fighting an internal experience.',[
    "Imagine holding one end of a rope in a tug-of-war. Let the opponent represent a difficult thought or feeling.",
    "Picture pulling harder and ask what else you can do while both hands and your attention are occupied.",
    "Imagine releasing your end. The opponent can still be there. Notice what changes about your effort and attention.",
    "Name something you could now do in the situation you care about."],
    'If your hands were free for a moment, what would you use them for?',
    'A writer stops spending the first ten minutes of work arguing with doubt and begins a rough sentence.',
    'Ask what “putting down the rope” would look like in their next real situation.');
  add('Passengers on the bus','Values','Values in action','bus','Separate the direction a person chooses from the thoughts that accompany them.',[
    "Imagine driving a bus. Choose a direction that represents something you care about.",
    "Give one or two passengers the voices of thoughts, memories or feelings that show up along this route.",
    "Imagine stopping to argue with a passenger. What happens to the journey while you try to win?",
    "Now imagine changing direction to keep the passengers quiet. Where would the bus end up?",
    "Practise steering toward your chosen destination while allowing objections on board. Name one real-world move that steering decision could represent."],
    'What can the driver still choose while that passenger is talking?',
    '“You will look awkward” comes along on the way to choir practice. The client still opens the rehearsal-room door.',
    'Have the client name the passenger and a specific action in the same sentence.');
  add('Word repetition','Cognitive','Working with thoughts','lemon','Hear how a familiar word can become a sound as its associations shift.',[
    "Say a familiar word such as lemon. Notice any image, taste or physical reaction it brings up.",
    "Repeat the word aloud together for about half a minute. Pause to describe any change in its sound or meaning.",
    "If the person wants to continue, agree on one or two words from a manageable, sticky thought. Notice how those words land before repeating them.",
    "Repeat the chosen words briefly, then discuss what changed or stayed the same. Consider when the person might willingly try the exercise again."],
    'At what point, if any, did you notice the sounds more than the meaning?',
    '“Lemon” starts as a taste and then becomes a pattern of syllables.',
    'Ask what changed, including if the word remained just as meaningful.');
  add('Chessboard perspective','Cognitive','Working with thoughts','chess','Use a chessboard to explore the perspective from which competing thoughts are noticed.',[
    "Picture two teams of pieces. Give them the voices of conflicting thoughts or feelings about one situation.",
    "Imagine having to choose a side and win every move. Notice where your attention goes.",
    "Try taking the perspective of the board. It can hold both teams as their positions change.",
    "Ask what direction the whole board could move in while both sides remain on it. Connect that option to one real choice."],
    'From the board’s perspective, which thoughts can be present at once?',
    '“Try it” and “you might fail” sit on the same board while a student decides whether to volunteer.',
    'Ask the client to describe two competing thoughts without having to settle their argument.');
  add('Leaves on a stream','Cognitive','Working with thoughts','leaves','Practise observing the arrival and departure of thoughts using a visual image.',[
    "Sit comfortably and settle attention on a few natural breaths. You can keep your eyes open.",
    "Picture a stream carrying leaves past you. Choose a spot from which to watch.",
    "As each thought arises, imagine its words or image resting on a leaf. Allow the leaf to move at the pace of the stream.",
    "If you drift into planning or lose the picture, recognise that shift and return to watching. Finish by widening attention to the room."],
    'What happened when a leaf seemed to get stuck?',
    'A client puts “I need to reply” on a leaf, notices planning the reply, and returns to the exercise.',
    'Ask whether they noticed at least one moment of getting caught or returning.');
  add('Hands as thoughts','Cognitive','Working with thoughts','hands','Use hand position to explore how a thought can occupy attention.',[
    "Choose a person, task or difficulty that deserves attention. Imagine it in the space in front of you.",
    "Let your hands represent thoughts and feelings. If comfortable, bring them near your face and notice what disappears from view.",
    "Try to attend to the imagined task. How easy would it be to notice the other person, see what is happening and respond?",
    "Slowly lower your hands into your lap. Look again at the room and imagine taking action.",
    "Notice that the hands are still there. Ask when a thought might be useful information and when you want to give the task more attention."],
    'With the hands still here, what else becomes available?',
    'Moving hands down makes it possible to read a note on the desk while still seeing the hands.',
    'Ask what the demonstration suggests about paying attention during a difficult conversation.');
  add('Naming a recurring story','Cognitive','Working with thoughts','naming','Give a familiar cluster of thoughts a short, recognisable title.',[
    "Notice familiar thoughts that tend to turn up together. Describe the common storyline in your own words.",
    "Imagine that storyline as a film or a book. Choose a short title that helps you recognise it without putting yourself down.",
    "When those thoughts next appear, quietly acknowledge the story by name. Turn attention back to what you want to do in that moment."],
    'If this familiar storyline had a title, what would fit?',
    'Before speaking in seminars, “Everyone else belongs here” becomes the title of a familiar story.',
    'At follow-up, ask when the client recognised the pattern and what happened next.');
  add('Continuous observer exercise','Cognitive','Working with thoughts','bus','Notice a sense of perspective across changes in thoughts and experience.',[
    "Notice present sights, sounds and sensations. Ask permission before inviting memories and keep the scenes manageable.",
    "Recall an ordinary moment from a previous season. Imagine looking out through your own eyes then and notice a specific sound or sight.",
    "Repeat with an earlier period if wanted. Compare what changed in the scenes with the experience of being there to notice them.",
    "Return to the room. Ask how the exercise felt and what, if anything, the person recognised across the memories."],
    'What did you notice about the viewpoint from which you observed each moment?',
    'A client recalls making tea, then notices sitting in session, naming how different both scenes feel.',
    'Ask for their own description and leave space for the exercise to feel unfamiliar.');
  add('Struggle switch','Emotional','Willingness','switches','Distinguish an initial feeling from the extra struggle over having it.',[
    "Choose a manageable feeling and identify what happened just before it arose.",
    "Imagine a switch turning on a fight with the feeling. Name what follows, such as shame about being anxious or frustration with sadness.",
    "Now imagine leaving the original feeling alone for a moment. Notice whether the additional struggle changes.",
    "Identify one response to the actual situation that is available even if the first feeling is still present."],
    'When you noticed anxiety, how did you react to the fact you felt anxious?',
    'A speaker notices embarrassment, followed by anger at being embarrassed. Naming both makes a pause possible.',
    'Can the person distinguish the first feeling from their reaction to it?');
  add('Thought suppression demonstration','Cognitive','Working with thoughts','magt','Explore what happens when a person deliberately tries to exclude a harmless thought.',[
    "Agree on a harmless target image, such as the chocolate cake in the published exercise.",
    "For a brief period, try to keep that image entirely out of awareness. End the trial and let the effort stop.",
    "Ask whether the image appeared and how the person checked. Explore whether a similar pattern occurs when they try to control everyday thoughts."],
    'How did you know whether the umbrella was gone?',
    'A client notices they had to check for the umbrella to see whether it was still there.',
    'Ask what happened for this person, including if the image stayed away.');
  add('Description and evaluation','Cognitive','Working with thoughts','cup','Practise hearing the difference between an observation and an appraisal.',[
    "Look at a cup together. Describe properties another person could inspect, such as its material or shape.",
    "Call it a good cup or a bad cup. Ask what use or preference would make each opinion understandable.",
    "Consider whether the same cup could attract opposite judgements while its physical properties stay the same. Apply the distinction to an everyday example."],
    'Which part might two observers agree they saw?',
    '“My page has three crossed-out lines” is an observation. “This page is a mess” adds a judgement.',
    'Invite the client to identify one description and one evaluation in their own example.');
  add('Dropping anchor','Grounding','Attention in everyday life','anchor','Practise staying engaged with the room while acknowledging an internal experience.',[
    "Acknowledge. Quietly put words to the thoughts or feelings that are present. Take a moment to recognise them.",
    "Connect. Feel your feet against the floor or press your fingertips together. Notice that you can choose a small movement while the feeling is here.",
    "Engage. Notice a sight and a sound, then give attention to the person or activity in front of you. Repeat the three movements of attention as needed."],
    'Can you notice the worry and also hear the question I am asking?',
    'A student notices dread, presses fingers together and returns attention to the next instruction.',
    'Ask which outward activity the person was able to reconnect with.');
  add('Mindful body scan','Grounding','Attention practice','whole','Move attention through the body, observing sensations without needing to change them.',[
    "Choose a supported position and notice a few breaths. Pick a shorter scan or an outside focus if preferred.",
    "In the VA sequence, attention begins at the toes of the left foot. Notice contact, pressure, temperature, or simply an absence of sensation.",
    "Move through one region at a time, releasing attention from the last before visiting the next. Include the legs, trunk, arms and head as comfortable.",
    "If attention wanders, return to the area you last remember. Skip any area you do not want to explore.",
    "Bring attention back to breathing and then to the room. Take time to look around before continuing."],
    'What could you notice in that area, if anything?',
    'A client notices warmth in one palm and little sensation at the elbow.',
    'Ask which areas were easy to notice and which they would choose to skip.');
  add('Mindful eating','Grounding','Attention in everyday life','eat','Use a familiar bite of food to notice details usually missed during eating.',[
    "Choose a familiar, suitable bite of food. Use another exercise if eating is uncomfortable or medically unsuitable.",
    "Sit down and set competing activities aside. Look at the food before picking it up.",
    "Eat at a comfortable, unhurried pace. Follow changes in flavour and texture as you chew and swallow.",
    "Bring your attention back to the next bite when your mind wanders. Afterwards, describe one detail you would usually miss."],
    'Which detail did you notice when you slowed down?',
    'A piece of apple changes from crisp to soft, and its flavour lingers briefly.',
    'Ask for one sensory detail the client usually overlooks.');
  add('Mindful walking','Grounding','Attention in everyday life','walk','Anchor attention in the changing sensations of movement.',[
    "Choose a safe path and walk at a pace that lets you stay aware of your surroundings.",
    "Notice the weight on your feet before following one foot as it lifts, moves forward and meets the ground.",
    "Follow the next transfer of weight. Explore pressure, the sound of a footfall or the rhythm of breathing. Choose one as an anchor.",
    "When planning or remembering catches your attention, acknowledge it and return to that anchor. Continue for the distance you agreed."],
    'Which part of a step is easiest to follow?',
    'On a quiet corridor, a person notices heel contact and the transfer of weight onto the next foot.',
    'Ask the person to describe the cue they used to come back to walking.');
  add('Mindfulness of sounds','Grounding','Attention practice','whole','Attend to sounds as changing sensory events.',[
    "Pause in a place where it is safe to listen. Attend to a sound already present.",
    "Explore its pitch, loudness and direction. Notice whether it is steady or comes and goes.",
    "Listen to another sound and compare its qualities. When attention wanders, gently return to the sounds around you."],
    'Can you follow a sound until it changes or fades?',
    'A fan hums steadily while a distant chair scrapes once and stops.',
    'Ask for a quality of one sound beyond its likely source.');
  add('Three-minute breathing space','Grounding','Attention practice','oxford','Use a brief sequence of broad awareness, focused attention and expansion.',[
    "Awareness. Pause in a steady posture. Notice the thoughts, emotions and physical sensations already present without trying to adjust them.",
    "Gathering. Bring attention to the changing sensation of breathing in the abdomen. When the mind wanders, return to a single in-breath or out-breath.",
    "Expanding. Widen attention around the breath to include the whole body, its posture, facial expression and contact with the ground. Carry that broader awareness into the next activity."],
    'As you widen your attention again, what else is here?',
    'Before opening a message, a client notices tension, follows a few breaths, then feels the chair and rereads the message.',
    'Ask which of the three shifts they could recognise and use independently.');
  add('Mindful movement','Grounding','Attention in everyday life','whole','Attend to a gentle movement from its beginning to its end.',[
    "Settle into a comfortable seat and notice breathing. Use only movements that feel comfortable.",
    "Attend to your jaw. Notice where the teeth meet, then gently release any clenching.",
    "Let your head rest in a neutral position. If comfortable, slowly look to either side, returning to centre between movements.",
    "Notice the shoulders as they rise and settle. Try a small shoulder roll in each direction, or simply observe them at rest.",
    "Return attention to breathing. Check your jaw, neck and shoulders once again before continuing with your day."],
    'At what point did you first notice that the movement had begun?',
    'A person follows their fingers uncurling and notices the pause before the next movement.',
    'Ask what sensory cue informed the decision to continue or stop.');
  add('Mountain meditation','Grounding','Attention practice','mountain','Use mountain imagery to explore steadiness during changing experiences.',[
    "Sit in a supported posture and follow the breath for a few moments.",
    "Imagine a mountain. Picture the shape of its summit, slopes and broad base.",
    "Explore how its posture might feel in your own seated body. Notice the support beneath you.",
    "Imagine changing light, seasons and weather passing around the mountain. Notice which aspects of the mountain remain present.",
    "Sit briefly with the image and reflect on what it offers, if anything, for meeting a changing feeling. Reorient to the room."],
    'What stays in place in your picture as the weather changes?',
    'A client imagines clouds moving across a hillside while noticing contact with the chair.',
    'Ask the client to name one feature of the image they could recall later.');
  add('Guided imagery','Grounding','Attention practice','scene','Build a personally chosen scene using comfortable sensory details.',[
    "Choose a comfortable position and a remembered or imagined place that feels pleasant. Agree that you can pause or change the scene.",
    "Imagine its shapes, colours and layout. Take time with one feature rather than filling every detail.",
    "Notice sounds and then any scent that belongs to the scene. Use whichever senses feel accessible.",
    "Allow the image to fade as you breathe out. Attend to your physical contact with the chair or floor, and notice how you feel now."],
    'Which detail would you like to include or leave out?',
    'A client imagines rain on a veranda but leaves out the sound of thunder.',
    'Ask which details supported the experience and whether they want to use it again.');
  add('Loving-kindness meditation','Emotional','Compassion practice','kind','Practise directing a brief wish of goodwill toward a chosen person.',[
    "Settle your gaze and notice several natural breaths.",
    "Bring to mind someone, or a pet, for whom affection comes easily. Notice what draws you to them.",
    "Consider a manageable difficulty they have faced. Observe the caring response you would like to offer.",
    "If it feels possible, turn some of that care toward a difficulty of your own. Pause there briefly and return attention to the room."],
    'What wish would sound natural in your own words?',
    'A client pictures a sibling and silently wishes them an easier afternoon.',
    'Ask which words felt sincere and whether the person would change the recipient.');
  add('Supportive touch','Emotional','Compassion practice','touch','Explore a self-chosen gesture of support during an ordinary difficult moment.',[
    "When you notice stress, pause for two or three comfortable breaths. Choose whether you would like to try touch.",
    "Rest a hand on your chest or choose another comfortable contact, such as holding your own hand. You can stop at any point.",
    "Attend to the warmth, gentle pressure and movement beneath your hand. Adjust the contact to what feels supportive.",
    "Stay as long as you wish. Note which gesture, if any, you might want to use another time."],
    'Would either hand position feel comfortable enough to try?',
    'A client prefers holding one thumb lightly to placing a hand on their chest.',
    'Ask whether there is a gesture they would willingly use again.');
  add('Self-compassion journal','Emotional','Compassion practice','journal','Reflect on a difficult event through awareness, common humanity and kindness.',[
    "Set aside a quiet moment in the evening. Choose something from the day that was painful or prompted self-criticism.",
    "Write what happened and how it felt. Use language that acknowledges the difficulty as you experienced it.",
    "Reflect on what connects this moment with being human. Consider circumstances that help you understand your response.",
    "Write a few caring sentences to yourself, as you might to someone you value. The published practice invites a daily entry for one week."],
    'What could you say that acknowledges both the difficulty and your humanity?',
    'After missing a deadline, a student records disappointment and writes a supportive plan to contact the tutor.',
    'At follow-up, ask which part of the written reflection was easiest to use.');
  add('Compassionate friend imagery','Emotional','Compassion practice','friendScript','Imagine a supportive presence whose response combines warmth and understanding.',[
    "Settle comfortably and imagine a place where you feel at ease. Explore one or two details.",
    "Picture a trustworthy being with qualities of kindness and wisdom. Let its appearance take whatever form feels right.",
    "Choose whether to approach or invite the friend closer. Keep a distance that feels comfortable.",
    "Spend a moment in their company and notice any words, feelings or gestures that arise. Let the image go at your own pace and return to the room."],
    'How would this companion show they understood without rushing to fix it?',
    'A client imagines sitting quietly beside a gentle dog before finding words for a difficult week.',
    'Ask what felt believable or unhelpful about the imagined response.');
  add('Giving and receiving compassion','Emotional','Compassion practice','msc','Balance care for oneself and another person using the rhythm of breathing.',[
    "Notice the natural rhythm of breathing. Let attention settle on the sensation of breathing in and out.",
    "With an in-breath, imagine receiving something kind that you need. Use a word or image if that feels natural.",
    "Bring to mind someone you care about. As you breathe out, imagine offering them a kind wish.",
    "Alternate receiving and offering care. Give more breaths to either person when you want to, then let the imagery go."],
    'What happens when your own needs get a turn?',
    'A caregiver alternates “some rest for me” with “some ease for you.”',
    'Ask whether they could include themselves and what balance felt workable.');
  add('Mindful noting','Grounding','Attention practice','labels','Apply light, brief labels to shifts in present-moment experience.',[
    "Settle attention on a simple sensation such as breathing. Notice what next becomes prominent in awareness.",
    "Quietly give that experience a short name, perhaps hearing, warmth or planning. Use a gentle tone.",
    "Return attention to the experience itself. When it changes, notice the next prominent event, or return to breathing if there is no clear focus."],
    'Which short label fits what you noticed just now?',
    '“Remembering” describes a quick image of yesterday before attention returns to a sound.',
    'Ask whether labelling helped them recognise a change in attention.');
  add('Soften, soothe, allow','Emotional','Compassion practice','comfort','Respond to the bodily experience of a manageable emotion with gentle care.',[
    "Choose a manageable emotion and name it. If comfortable, locate a sensation connected to it.",
    "Soften. See whether the muscles around that sensation can ease slightly, without forcing a change.",
    "Soothe. Offer the area a caring phrase or an optional comforting touch.",
    "Allow. Give the feeling permission to be present for a moment. Reorient to the room whenever you choose."],
    'Would any part of this feel more manageable with a little kindness?',
    'A client notices a tight jaw, loosens it slightly and offers themselves a moment before answering.',
    'Ask which component felt workable and which they would leave out.');
  add('Three good things','Emotional','Savouring','good','Record three specific positive events and explore what contributed to them.',[
    "In the evening, write down three things that went well that day. Small moments count.",
    "Give each event a short title and record what happened, including who did what.",
    "Describe how you felt at the time and how you feel as you remember it now.",
    "For each event, consider what helped it happen. The published exercise repeats this each evening for at least a week."],
    'What helped that small moment happen today?',
    'A good conversation happened because a classmate waited after class and the client paused to talk.',
    'Review an entry and ask whether it identifies both an event and a contributing factor.');
  add('Savouring walk','Emotional','Savouring','savor','Spend time attending to pleasant details along an everyday route.',[
    "Choose an accessible outdoor route. The published activity suggests a 20-minute walk each day for a week. Adapt the duration to the person.",
    "As you walk, notice details that you find pleasant or interesting. A sound, a colour, a scent or an interaction can work.",
    "Pause where safe and attend to one detail long enough to describe what you enjoy about it.",
    "Continue looking for other moments. If repeating the practice, vary the route when possible to notice things you have overlooked."],
    'What did you want to linger with?',
    'Sunlight on a rain-wet leaf becomes the focus for a few moments on the way home.',
    'Ask what was different about the route when the person deliberately lingered.');
  add('Best possible self writing','Values','Imagining a future','future','Use a detailed imagined future to explore hopes and priorities.',[
    "Picture a future in which life is going well in areas that matter to you. Consider relationships, learning, work, health or interests.",
    "Set aside 15 minutes to write continuously about that future. Pick a particular scene and bring in people, places and actions.",
    "If your attention moves to current obstacles, gently return to describing the future scene. Let yourself write freely without editing language or spelling."],
    'Which part of your imagined day felt especially worth working toward?',
    'A client writes about cooking dinner with friends and realises connection matters more than a particular job title.',
    'Ask for one priority the writing brought into clearer focus.');
  add('Compassionate motivation','Values','Compassion practice','motive','Explore the caring intention beneath a harsh attempt at self-motivation.',[
    "Recall a change you try to make by criticising yourself. Notice how being spoken to that way feels, and offer yourself some care for that hurt.",
    "Imagine what an encouraging mentor might say about the same behaviour. Write a message that supports the change you genuinely want.",
    "When the criticism returns, pause to recognise its impact. Try the supportive wording again and notice what it is like to act from that starting point."],
    'If the wish underneath the criticism could speak kindly, what would it ask?',
    '“Stop being lazy” becomes a wish for more energy to play with family and an invitation to take a brief walk.',
    'Ask the client how willing they feel to act after hearing each version.');
})();
