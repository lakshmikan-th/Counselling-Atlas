// Practitioner-written examples and prompts. Sources identify the originating practice.
(() => {
  const sources = {
    mi: ['SAMHSA · TIP 35, chapter 3', 'https://www.ncbi.nlm.nih.gov/books/NBK571068/'],
    sf: ['Solution Focused Brief Therapy Association · Treatment manuals', 'https://www.sfbta.org/Resources/sfbt-treatment-manuals'],
    nar: ['Dulwich Centre · Michael White’s workshop notes', 'https://dulwichcentre.com.au/writings-by-michael-white/'],
    author: ['Dulwich Centre · Re-authoring map', 'https://dulwichcentre.com.au/courses/maps-of-narrative-practice/lessons/re-authoring-map/'],
    doc: ['Dulwich Centre · Documents and audiences', 'https://dulwichcentre.com.au/courses/what-is-narrative-practice-a-free-course/lessons/documents-audiences/'],
    implicit: ['Dulwich Centre · Exploring the absent but implicit', 'https://dulwichcentre.com.au/wp-content/uploads/2020/01/Explorations-of-the-absent-but-implicit-by-Jill-Freedman-1.pdf'],
    ipt: ['WHO · Group interpersonal therapy for depression', 'https://www.who.int/publications/i/item/group-interpersonal-therapy-for-depression'],
    family: ['Indian Journal of Psychiatry · Family interventions', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7001353/'],
    geno: ['SAMHSA · TIP 39, chapter 4', 'https://www.ncbi.nlm.nih.gov/books/NBK571079/']
  };
  const entries = [];
  function add(group, key, family, name, summary, steps, prompt, example, check) {
    const [source, url] = sources[key];
    entries.push({ name, family, group, summary, steps, prompt, example, check, source, url });
  }
  const mi = (...args) => add('Motivational interviewing', 'mi', ...args);
  mi('Relational','Agenda mapping','Agree on a focus when several concerns compete.',
    ["Invite the client to name topics for today.", "Ask permission to add a concern you need to discuss.", "Lay out the possible topics together, leaving space for another idea.", "Ask where they would like to start and agree on a focus."],
    'Which of these would make today feel worthwhile?','A student lists sleep, money and deadlines, then chooses money because the fee deadline is tomorrow.','Ask the client to describe the agreed focus in their own words.');
  mi('Relational','Elicit–provide–elicit','Offer information in a way that leaves room for the client’s knowledge and judgement.',
    ["Elicit. Ask permission and find out what the person knows or wants to hear.", "Provide. Share a small amount that answers their question, using plain language.", "Elicit again. Invite their reaction and listen for what the information means to them."],
    'Where does that fit with what you have noticed?','A client asks how counselling works. After hearing their expectations, the counsellor describes one session and asks what feels useful.','Hear the client’s interpretation or a question that still needs answering.');
  mi('Values','Evoking change talk','Invite the person to give their own reasons for considering a change.',
    ["Agree on the change under discussion.", "Ask an open question about what the person wants, could do, needs, or sees as a reason to change.", "Listen for their own reasons. Reflect one back and invite a specific example.", "Gather their statements into a short summary and check how they hear them together."],
    'If you made this change, what would it give you?','Someone considering earlier nights says they miss having breakfast with their child. The counsellor explores that reason.','Check that the reason belongs to the client, including if they remain undecided.');
  mi('Values','Looking back','Use a comparison with an earlier period to explore what a client misses.',
    ["Agree on the behaviour the client wants to explore.", "Invite them to recall ordinary life before that pattern began.", "Ask what has changed since then.", "Reflect a difference that matters to them and invite correction."],
    'What would you like to have room for again?','Before weekend overtime, Meera played badminton with her cousins. She misses the company more than the sport.','Identify one feature the client wants to carry forward.');
  mi('Values','Looking forward','Imagine how a chosen change might affect an ordinary future day.',
    ["Choose a future point that feels meaningful to the client.", "Imagine the change they have in mind has happened.", "Invite details about a day, a relationship or an activity in that future.", "Listen for the reason they would value that difference."],
    'Suppose this went as you hoped. How might Tuesday evening look?','A student imagines submitting work earlier and joining friends for dinner. Dinner with friends matters more than a higher mark.','Ask which detail still matters once they consider the work involved.');
  mi('Values','Exploring extremes','Explore a client’s own hopes or concerns about the direction of a behaviour.',
    ["Agree on a behaviour the client has mixed feelings about.", "Ask what concerns them most about where it might lead.", "Invite their best hope if they chose to change it.", "Reflect the outcome they care about and let them decide whether to pursue it."],
    'Which possible outcome feels important enough to pay attention to?','A worker considering fewer late shifts worries about losing time with family and hopes to regain a shared evening.','Check which concern is theirs and whether they want to act on it.');
  mi('Behavioural','Confidence ruler','Locate practical supports for a change the client already wants to make.',
    ["Name one change the person is considering.", "Ask for a confidence rating between zero and ten.", "For a positive rating, explore what puts it above a lower number. At zero, ask what would make a first step possible.", "Ask what would lift confidence slightly. Identify a past success, skill or support they could draw on."],
    'What would bring that four up to a five?','A student wants to call a tutor. Writing the opening sentence would move confidence from four to five.','Ask whether adding the support changes the rating or the planned action.');
  mi('Relational','Emphasising autonomy','Restore ownership when a client feels pressured to agree.',
    ["Notice when the conversation has begun to feel like persuasion.", "Acknowledge any real constraints, including requirements for attendance.", "Identify choices that still belong to the client.", "Invite their own view and accept their right to disagree."],
    'Given the choices you do have, where would you like to start?','In a required meeting, the counsellor distinguishes compulsory attendance from the student’s choice about discussing home life.','Check that the client can decline or suggest a different focus.');
  mi('Behavioural','Change planning','Turn a client’s expressed readiness into a plan they can revise.',
    ["Check readiness to plan and record the change in the client’s words.", "Write down what makes the change worth undertaking.", "Identify actions and when each can begin.", "Identify people who can help and the specific help to request.", "Decide what signs would show the plan is working.", "Anticipate obstacles and discuss how the plan could be adapted."],
    'What would make this plan yours?','Arun chooses a screen-free breakfast on Tuesday and will put his phone on charge outside the kitchen.','At review, ask what actually happened and what they would keep or change.');
  const sf = (...args) => add('Solution-focused practice', 'sf', ...args);
  sf('Values','Best hopes question','Give the client a say in what would make the conversation useful.',
    ["Ask what would make this meeting worthwhile.", "Listen for a difference the client wants in everyday life.", "Ask what they would do or notice if some of that difference were present.", "Check the description against what the client hoped to gain."],
    'What would tell you that coming here today was worth your time?','“I need clarity” becomes “I want to leave knowing which conversation to have first.”','Return to the agreed sign before ending the session.');
  sf('Cognitive','Miracle question','Describe observable signs of a preferred future through an imagined overnight change.',
    ["Invite the client to picture going home and following their ordinary evening routine.", "Imagine that the concern was resolved during sleep, so the client has not yet heard the news.", "Walk through waking up. Ask for the earliest observable clue.", "Follow what the client would do next and how someone else might respond.", "Explore whether any small part of that morning has happened already."],
    'Before anyone tells you things have changed, what would you notice?','The client pictures opening the curtains and eating breakfast at the table with their sister.','Ask which detail they would recognise if a little of it happened tomorrow.');
  sf('Behavioural','Exception finding','Investigate an occasion when an expected problem was absent or less powerful.',
    ["Invite a recent example when the expected difficulty was smaller or absent.", "Reconstruct where it happened, who was present and what each person did.", "Ask what the client contributed and what else made the difference possible.", "Explore whether they would welcome more of it and what might help it happen again."],
    'When did this almost happen but go a little differently?','A parent recalls one calmer homework evening and notices that the child chose the first task.','Identify a concrete difference between the exception and a usual episode.');
  sf('Emotional','Coping questions','Discover how someone has got through a difficult period when improvement is hard to see.',
    ["Recognise the difficulty in the client’s words.", "Ask how they managed a particular stretch of time.", "Explore the actions, people or circumstances that helped them get through it.", "Invite them to say which support they would want available again."],
    'What helped you get from yesterday afternoon to this morning?','During a very hard week, a client kept attending meals because a neighbour walked over with them.','Check what felt genuinely helpful and what still needs support.');
  sf('Behavioural','Progress scaling','Describe present progress and a recognisable small improvement.',
    ["Define the high end using the client’s preferred future. Agree on the low anchor together.", "Invite the client to place today on the scale.", "Ask what they are already doing that accounts for that position.", "Describe the first observable sign of moving a little higher."],
    'What would you see yourself doing at a four that you do less often at a three?','On a participation scale, four means asking one question in a tutorial.','Revisit the same anchors and ask for an example behind the next rating.');
  sf('Relational','Relationship questions','Make a hoped-for change observable through the eyes of someone who knows the client.',
    ["Let the client choose someone likely to notice a desired change.", "Ask what this person might see the client doing.", "Explore how that person might respond and what the client might do in turn.", "Check whether this picture matches the client’s own hopes."],
    'What might your friend notice you doing differently?','A student imagines a friend noticing that they stay for lunch after class.','Ask for a behaviour someone could actually observe.');
  sf('Behavioural','Pre-session change inquiry','Explore changes between booking the appointment and meeting.',
    ["Early in the meeting, ask what has shifted since the appointment was arranged.", "If something improved, explore the details and whether the client wants it to continue.", "If things held steady under pressure, ask what helped them keep going.", "If no useful change emerged, ask what would make today’s meeting worthwhile. Follow the branch that fits their answer."],
    'Since you arranged this meeting, what has stayed the same or shifted?','A client called their landlord while waiting for the appointment and wants help with the next conversation.','Agree whether the original goal still fits.');
  sf('Behavioural','Doing more of what works','Invite a client to repeat a helpful action in a setting they choose.',
    ["Identify an occasion that was closer to the client’s preferred future.", "Ask what the client did that helped.", "Invite them to choose whether and where to repeat it.", "Review what actually happened before planning another attempt."],
    'Which part of that good evening would you like to try again?','A pair of housemates try another ten-minute kitchen check-in after one helped them share chores.','At follow-up, find out whether repeating the action made a difference.');
  const nar = (key, ...args) => add('Narrative practice', key, ...args);
  nar('nar','Cognitive','Externalising the problem','Give a problem a client-chosen name that creates room to examine its influence.',
    ["Negotiate a name the client recognises for the difficulty.", "Explore its influence on daily actions, relationships or plans.", "Ask how the person regards those effects. Allow ambivalence.", "Invite an account of why they take that position and what it says about their priorities."],
    'If this pressure had a name of its own, what would you call it?','“I am lazy” becomes “the shutdown” in the client’s own words. They describe when it appeared at the library.','Check whether the new wording fits, and drop it if it does not.');
  nar('nar','Cognitive','Mapping the problem’s influence','Trace the effects of a named difficulty across everyday life.',
    ["Use the person’s name for the difficulty.", "Invite an example of its impact on ordinary activities or relationships.", "Explore any effects on how they see themselves or imagine their future.", "Let them identify the effects they most want to discuss."],
    'Where does the worry get the most say in your day?','Worry changes bus routes, phone calls and bedtime. Missing a friend’s calls matters most to the client.','Invite the client to amend the map or add an overlooked effect.');
  nar('nar','Values','Taking a position on effects','Help a client evaluate a problem’s influence in their own terms.',
    ["Recall an effect of the problem in the person’s own terms.", "Invite their view of that effect, leaving room for a mixed position.", "Ask what makes them take that view.", "Invite a story that helps explain why this matters to them."],
    'What is it about that effect that sits badly with you?','A client values privacy and dislikes how jealousy has drawn them into checking messages.','Ask how they would describe their own position after the conversation.');
  nar('author','Values','Re-authoring conversations','Connect a preferred action to other events and its meaning for identity.',
    ["Identify an occasion that does not fit the dominant account of the problem.", "Reconstruct the action and circumstances of that occasion.", "Explore what the action suggests about the person’s intentions or commitments.", "Move between meaning and action by asking about related events, earlier or still possible."],
    'When else have you stood up for that, even quietly?','A student who spoke up for a classmate remembers challenging a hurtful joke years earlier.','Invite the client to name the emerging thread using their own words.');
  nar('nar','Relational','Re-membering conversations','Explore how a significant person and the client shaped one another.',
    ["Invite the client to choose a significant figure and recall what that person gave them.", "Explore how they saw themselves through that person’s eyes.", "Ask what the client contributed in the other direction.", "Explore how knowing the client might have shaped the other person’s view of themselves."],
    'What did your teacher come to appreciate through knowing you?','A former pupil recalls a teacher encouraging their writing and remembers helping the teacher welcome newcomers.','Check whether the relationship feels represented in both directions.');
  nar('implicit','Values','Double listening','Listen for what distress reveals about something the person holds dear.',
    ["Hear how the difficult experience has affected the person.", "Listen for a contrast, such as disappointment suggesting a hope.", "Ask tentatively what they had hoped for and accept a correction.", "Invite a memory that shows how that hope became important."],
    'When being left out hurts this much, what does that tell us matters to you?','Hurt about an ignored invitation leads to a conversation about belonging and reciprocity.','Ask whether the suggested value fits their experience.');
  nar('doc','Relational','Therapeutic documents','Co-author a written record of a discovery the client wants to keep.',
    ["Ask whether the client wants a written record and what form would suit them.", "Choose a moment or phrase the client especially wants to remember.", "Compose a short account in their language. Read it back and invite changes.", "Agree who may keep it or see it, including keeping it private."],
    'Which sentence would you want to recognise as yours next month?','A client keeps a two-line note recording how they asked for help after a difficult lecture.','Check accuracy, ownership and who, if anyone, may see it.');
  nar('nar','Relational','Outsider-witness retelling','With consent, invite a prepared witness to reflect on a personally significant story.',
    ["Agree on a witness, privacy and permission to pause. Invite the client to tell their story while the witness listens.", "Ask the witness which words or moment caught their attention.", "Ask what image arose and what it suggests the storyteller holds important.", "Invite the witness to explain what in their own experience made that detail resonate.", "Ask how listening moved them or changed what they might do.", "Invite the storyteller to respond to the retelling in their own terms."],
    'Which part of what you heard back would you like to keep?','A chosen friend hears a story about returning to study and describes the image of a packed bag that stayed with them.','Ask the client which parts felt accurate or surprising.');
  const ipt = (...args) => add('Interpersonal therapy', 'ipt', ...args);
  ipt('Relational','Interpersonal inventory','Map important relationships and where support or strain is concentrated.',
    ["Identify important people and the client’s contact with them.", "Explore how the client feels in each relationship.", "Look for sources of strain and support, including recent changes.", "Ask what the client would like to change in a relationship relevant to their mood."],
    'Whom do you turn to when something difficult happens?','A student lists many classmates but notices that only a cousin knows about their recent loss.','Ask who is missing and whether the map reflects the support actually available.');
  ipt('Emotional','Linking mood and interpersonal events','Explore how a change in mood and a relationship event affected each other.',
    ["Choose a noticeable change in mood, including feeling better.", "Ask what happened with other people around that time.", "Explore how the interaction affected mood and how mood influenced the next interaction.", "Offer the possible link for the client to correct."],
    'After the unanswered call, what changed in how you felt and what you did?','After a missed call, a client felt rejected and stopped answering texts, which increased their isolation.','Ask which link fits their experience and what else might explain the change.');
  ipt('Relational','Communication analysis','Replay one interaction closely enough to locate where meanings diverged.',
    ["Choose one recent exchange that affected mood.", "Replay the words and gestures in order, including the other person’s reply.", "Explore what each turn meant to the client and how it changed their feelings or response.", "Locate a moment where a clearer message might have changed the exchange."],
    'What did you want them to understand when you said that?','“Fine” meant disappointment to the speaker, while their flatmate heard agreement.','Ask the client to describe one clearer way to express the intended message.');
  ipt('Relational','Interpersonal role-play','Rehearse a specific conversation in a low-pressure setting.',
    ["Choose a recent or anticipated exchange and agree on roles.", "Rehearse the exchange in the words the client would use.", "Pause to explore feelings and reactions. If helpful, switch roles to try the other position.", "Practise the revised exchange and identify what the client would use outside the session."],
    'Would you like to try the first sentence with me now?','A student practises asking a supervisor for a meeting and tries a shorter opening.','Ask which line they would actually use and which they would leave out.');
  ipt('Cognitive','Interpersonal decision analysis','Weigh realistic choices about a relationship problem.',
    ["Define one interpersonal problem that calls for a decision.", "Generate several possible responses before judging them. In a group, invite ideas with the client’s agreement.", "Discuss the likely benefits and costs of each.", "Let the client select an option or combination to try during the week."],
    'What might each option mean for you and for the relationship?','A worker weighs speaking to a colleague directly, seeking confidential advice or waiting until a deadline passes.','Identify the information or support they need before deciding.');
  ipt('Relational','Clarifying role expectations','Surface a mismatch between what two people expect of their relationship.',
    ["Choose a disagreement and identify what the client wants to change or preserve.", "Explore what the other person appears to expect, distinguishing guesses from things they have said.", "Review earlier attempts to resolve the difference.", "Discuss a safe next option, such as clarification, rehearsal or seeking support from an advocate."],
    'What did you each expect would happen after the move?','One sibling expected daily calls after relocation, while the other expected a weekly catch-up.','Ask whether the new formulation explains the disagreement more accurately.');
  ipt('Emotional','Role transition review','Explore the losses and new possibilities that accompany a changed role.',
    ["Describe what life was like before the transition and what has changed.", "Make room to mourn valued parts of the former role.", "Consider the difficulties and possibilities of the new role.", "Identify one skill or supportive relationship that might help with the adjustment."],
    'What did the old routine give you that you miss most now?','A new graduate misses campus friendships and chooses one former classmate to reconnect with.','Check which loss needs more space and which new demand has practical support.');
  ipt('Emotional','Grief-focused relationship review','Give space to remember a relationship and its place in life after a death.',
    ["With permission, invite a memory of the person who died.", "Explore what the relationship was like, including mixed feelings.", "Let the client decide whether to discuss the death, mourning rituals or difficult reminders.", "Ask what the loss has changed in everyday life and who can offer support now."],
    'Is there an everyday moment with them you would like me to know about?','A client remembers calling their father on the bus home and realises that the ride is now the loneliest part of the day.','Ask how the conversation landed and what they would like after it.');
  const fam = (key, ...args) => add('Family and systemic practice', key, ...args);
  fam('geno','Relational','Genogram','Draw family relationships and events across generations to explore patterns and resources.',
    ["Explain the purpose and agree which information the family wants to record.", "Start with the client, important relationships and current household.", "Add preceding and younger generations, including major events the family identifies.", "Mark patterns of connection, strengths and support using a shared key.", "Invite corrections and revisit the diagram as circumstances change."],
    'Who in your family has helped people through a similar change?','A client includes a chosen aunt who offered a stable home during two family moves.','Invite corrections and ask whether the picture has changed how they see their supports.');
  fam('family','Relational','Circular questioning','Explore how different people understand and respond to a recurring interaction.',
    ["Choose a concrete interaction with the family.", "Ask one member to describe how two others respond to each other.", "Invite another perspective and explore differences across people, time or situations.", "Let their replies guide the next question and revise the working account."],
    'When your brothers go quiet, who usually notices first and what do they do?','A parent thinks silence ends a disagreement, while a sibling sees it as a cue to seek reassurance.','Check whether more than one account can be represented without assigning blame.');
  fam('family','Relational','Family enactment','Observe a brief, consensual interaction in session and coach one change.',
    ["With family-therapy competence, establish that a live exchange is safe and voluntary. Avoid conjoint rehearsal where coercion or violence makes speaking unsafe.", "Select a familiar interaction and invite members to address each other directly.", "Observe the sequence, including interruptions, withdrawal and who speaks for whom.", "Coach a different exchange and ask what each person noticed."],
    'Could you show me how you usually decide who cooks on Saturday?','A parent answers for a teenager. With agreement, the practitioner invites the teenager to finish their own suggestion.','Ask each person whether the changed turn gave them more room to speak.');
  fam('family','Relational','Boundary making','Help family members clarify who participates in a decision and how others can contribute.',
    ["Explore who takes part in a recurring decision and how.", "Map where participation or separation creates difficulties in that family’s context.", "Agree on a safe change in who speaks or decides.", "Support the family in trying it and check the effect with each person."],
    'Which part of this decision belongs to you, and where would you welcome help?','Parents agree to handle a scheduling dispute directly so their child need not carry messages.','Ask how the new arrangement felt to the person previously placed in the middle.');
  fam('family','Behavioural','Behavioural contracting','Agree on a voluntary, specific and reviewable arrangement for a shared task.',
    ["Choose a realistic shared goal and check willingness to take part.", "Specify each person’s observable action and when it will happen.", "Record the agreed support, terms and review date in a form each person understands.", "Review how the agreement worked and renegotiate it together."],
    'What would each of you actually do, and when should we see how it went?','Two flatmates agree who washes dishes after weekday meals and review the arrangement on Sunday.','Ask each person whether the arrangement was feasible, fair and freely chosen.');
  // These source sections describe the skills. Conversational prompts can be adapted to the client.
  const sequenceReferences = {
    "freedman": ["Jill Freedman", "https://dulwichcentre.com.au/wp-content/uploads/2020/01/Explorations-of-the-absent-but-implicit-by-Jill-Freedman-1.pdf"],
    "docs": ["Dulwich Centre teaching faculty", "https://dulwichcentre.com.au/wp-content/uploads/2021/08/L1-in-Cairns-August-2021-handouts.pdf"],
    "geno": ["SAMHSA TIP 39, chapter 4", "https://www.ncbi.nlm.nih.gov/books/NBK571079/"],
    "family": ["Varghese and colleagues, clinical practice guidance", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7001353/"],
    "milan": ["Selvini Palazzoli and colleagues", "https://terapia.co.uk/wp-content/uploads/2021/03/Circularity-Neutraity.-The-Milan-Team.pdf"],
    "enact": ["George Simon, Structural Couple Therapy", "https://www.minuchincenter.org/wp-content/uploads/2020/10/Simon-SCT.pdf"],
    "mi": ["SAMHSA TIP 35, chapter 3", "https://library.samhsa.gov/sites/default/files/tip-35-pep19-02-01-003.pdf"],
    "plan": ["SAMHSA TIP 35, chapter 6", "https://library.samhsa.gov/sites/default/files/tip-35-pep19-02-01-003.pdf"],
    "ipt": ["WHO Group IPT for Depression", "https://www.who.int/publications/i/item/group-interpersonal-therapy-for-depression"],
    "sf": ["SFBTA treatment manual, second edition", "https://www.sfbta.org/SFBT_Revised_Treatment_Manual_2013.pdf"],
    "nar": ["Michael White, Workshop Notes", "https://www.dulwichcentre.com.au/michael-white-workshop-notes.pdf"],
  };
  const sequenceSections = {
    "Looking back": ["mi", "Looking back"],
    "Looking forward": ["mi", "Looking forward"],
    "Exploring extremes": ["mi", "Exploring extremes"],
    "Emphasising autonomy": ["mi", "Supporting autonomy"],
    "Best hopes question": ["sf", "Solution-focused goals"],
    "Coping questions": ["sf", "Coping and maintaining gains"],
    "Relationship questions": ["sf", "Miracle question follow-ups"],
    "Doing more of what works": ["sf", "Assignments between sessions"],
    "Mapping the problem’s influence": ["nar", "Statement of position map 1, effects"],
    "Taking a position on effects": ["nar", "Statement of position map 1, evaluation"],
    "Re-authoring conversations": ["nar", "Re-authoring conversations"],
    "Double listening": ["freedman", "Explorations of the absent but implicit"],
    "Therapeutic documents": ["docs", "Making documents and letters"],
    "Interpersonal inventory": ["ipt", "Chapter 2 · Interpersonal inventory"],
    "Linking mood and interpersonal events": ["ipt", "Chapter 4 · Linking mood to events"],
    "Grief-focused relationship review": ["ipt", "Section 5.1 · Grief"],
    "Genogram": ["geno", "Creating a genogram"],
    "Circular questioning": ["milan", "Circularity"],
    "Family enactment": ["enact", "Enactments in session"],
    "Boundary making": ["family", "Structural family therapy"],
    "Behavioural contracting": ["plan", "Negotiate a behavioral contract"],
    "Agenda mapping": ["mi", "Focusing"],
    "Elicit–provide–elicit": ["mi", "Exchanging information"],
    "Evoking change talk": ["mi", "Evoking"],
    "Confidence ruler": ["mi", "Confidence ruler"],
    "Change planning": ["plan", "Change Plan Worksheet"],
    "Miracle question": ["sf", "Miracle question"],
    "Exception finding": ["sf", "Exceptions"],
    "Progress scaling": ["sf", "Scaling questions"],
    "Pre-session change inquiry": ["sf", "Pre-session change"],
    "Externalising the problem": ["nar", "Statement of position map 1"],
    "Re-membering conversations": ["nar", "Re-membering map"],
    "Outsider-witness retelling": ["nar", "Definitional ceremony and witness responses"],
    "Communication analysis": ["ipt", "Chapter 4 · Technique 3"],
    "Interpersonal decision analysis": ["ipt", "Chapter 4 · Technique 4"],
    "Interpersonal role-play": ["ipt", "Chapter 4 · Technique 5"],
    "Role transition review": ["ipt", "Section 5.3 · Life changes"],
    "Clarifying role expectations": ["ipt", "Section 5.2 · Disagreements"],
  };
  for (const entry of entries) {
    const match = sequenceSections[entry.name];
    if (!match) continue;
    const [reference, section] = match;
    const [source, url] = sequenceReferences[reference];
    entry.sequenceSource = source + ' · ' + section;
    entry.sequenceUrl = url;
  }
  window.techniques.push(...entries);
})();
