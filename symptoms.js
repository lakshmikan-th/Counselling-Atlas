(()=>{
const nimh='https://www.nimh.nih.gov/health/publications/';
const who='https://www.who.int/news-room/fact-sheets/detail/';
const apa='https://www.psychiatry.org/patients-families/';
// Manually selected reading topics. No scoring or client data in resource URLs.
const topics=[
['Low mood and depression','Major depressive disorder','Single episode depressive disorder (6A70) or recurrent depressive disorder (6A71)',
 ['Feeling low, empty or hopeless, or losing interest in things that usually bring pleasure.',
 'Less energy, poor concentration, guilt or feeling worthless.',
 'Sleeping or eating much more or less than usual. Thoughts of death or suicide need a direct safety check.'],
 'A child may seem irritable, stop playing or pull away from friends. Ask what has changed at home and school.',
 'Has there been a clear change lasting most days? Ask about past periods of unusually high energy, physical illness and recent losses.',
 nimh+'depression'],
['Anxiety and ongoing worry','Generalized anxiety disorder','Generalized anxiety disorder (6B00)',
 ['Worry about several everyday things that feels hard to stop.',
 'Feeling on edge, tired or irritable, with tight muscles or trouble settling at night.',
 'Trouble focusing because the mind keeps returning to what might go wrong.'],
 'Children may keep asking if they got things right, worry about school or have frequent stomach aches.',
 'What does the worry cover, how long has it been happening and what does it get in the way of?',
 nimh+'generalized-anxiety-disorder-gad'],
['Panic attacks','Panic disorder','Panic disorder (6B01)',
 ['Sudden waves of intense fear with a pounding heart, trembling, sweating or breathlessness.',
 'Dizziness, tingling, feeling unreal or fearing loss of control.',
 'After repeated unexpected attacks, worrying about another one or avoiding places and activities.'],
 'A child may describe scary body feelings without being able to name the fear.',
 'One attack alone does not establish panic disorder. New severe chest pain, fainting or breathing difficulty needs urgent medical attention.',
 nimh+'panic-disorder-when-fear-overwhelms'],
['ADHD and attention','Attention-deficit/hyperactivity disorder','Attention deficit hyperactivity disorder (6A05)',
 ['Often losing things, missing details or finding it difficult to finish everyday tasks.',
 'Getting distracted, losing track of time or struggling to organise several steps.',
 'Some people also feel restless, interrupt often or find waiting very hard.'],
 'Compare with children at a similar developmental stage. Ask about play, classroom routines and home life.',
 'Look for a pattern since childhood in more than one setting. In adults, ask about appointments, work and home routines. Also check sleep, anxiety and learning needs.',
 nimh+'attention-deficit-hyperactivity-disorder-what-you-need-to-know'],
['Autism / ASD','Autism spectrum disorder','Autism spectrum disorder (6A02)',
 ['Differences in back-and-forth conversation, sharing interests or reading social cues.',
 'Repetitive movements or speech, strong interests or a preference for predictable routines.',
 'Sounds, textures, light or changes in routine may feel unusually intense or barely noticeable.'],
 'Explore play, gestures, communication and how the child handles changes. Let them show you in their preferred way.',
 'Ask about early development, different settings, strengths and support needs. Social effort can be hard to see from the outside. One behaviour alone tells very little.',
 'https://www.nimh.nih.gov/health/statistics/autism-spectrum-disorder-asd'],
['OCD and repeated rituals','Obsessive-compulsive disorder','Obsessive-compulsive disorder (6B20)',
 ['Unwanted thoughts, images or urges that return and cause distress.',
 'Repeated checking, washing, counting or silent mental rituals to ease distress or prevent a feared event.',
 'Relief may be brief. The thoughts or rituals may take up time or interrupt daily life.'],
 'Children may need a routine repeated until it feels right and may find it hard to explain why.',
 'What happens if the person delays the ritual? Clarify the difference between an unwanted thought and an intention. Check safety directly when relevant.',
 nimh+'obsessive-compulsive-disorder-when-unwanted-thoughts-or-repetitive-behaviors-take-over'],
['Trauma and PTSD','Posttraumatic stress disorder','Post traumatic stress disorder (6B40)',
 ['Nightmares or vivid memories that can feel as if an event is happening again.',
 'Avoiding reminders, places, people or thoughts connected with the event.',
 'Feeling on guard, startling easily, feeling distant or having trouble sleeping.'],
 'Children may show changes in play, sleep or separation from a trusted adult. Avoid pressing for details.',
 'Start with current safety. Ask about timing and impact with permission. The two manuals group symptoms differently, so check the relevant requirements.',
 nimh+'post-traumatic-stress-disorder-ptsd'],
['Bipolar mood changes','Bipolar I disorder and bipolar II disorder','Bipolar type I disorder (6A60) and bipolar type II disorder (6A61)',
 ['A distinct stretch of unusually high or irritable mood with much more energy or activity than usual.',
 'Needing far less sleep while still feeling energetic, talking faster or having racing thoughts.',
 'Unusual confidence or risky decisions. Separate periods of low mood and lost interest may also occur.'],
 'Look for a clear change from the young person’s usual behaviour. Irritability alone is too broad a clue.',
 'Ask when the change started and ended, what others noticed and how judgement was affected. Seek urgent assessment for severe agitation, unsafe behaviour or loss of contact with reality.',
 nimh+'bipolar-disorder'],
['Psychosis and changes in perception','Schizophrenia spectrum and other psychotic disorders','Schizophrenia or other primary psychotic disorders',
 ['Hearing or seeing things other people do not seem to notice.',
 'Strong beliefs that others are trying to harm or control the person, or difficulty telling what is real.',
 'Speech becomes hard to follow, or there is a marked change in self-care, work or social contact.'],
 'Ask about development, imagination, sleep and context. Seek specialist input for new or distressing experiences.',
 'Psychosis can have many causes. Check culture, sleep, medicines, substances and physical health. Seek prompt assessment for new symptoms and emergency help for immediate danger or sudden confusion.',
 nimh+'understanding-psychosis'],
['Borderline personality patterns / BPD','Borderline personality disorder','Personality disorder (6D10) with a borderline pattern qualifier (6D11.5)',
 ['Strong fear of being left, intense shifts in relationships or a changing sense of self.',
 'Emotions that change quickly, deep emptiness or difficulty managing anger.',
 'Impulsive actions or feeling disconnected under stress. Assess any self-harm or suicide concerns directly.'],
 'Avoid drawing personality conclusions from a young person’s distress. Seek a developmentally informed specialist assessment.',
 'Explore patterns over time and across relationships. A single crisis cannot establish this. ICD-11 uses a severity assessment and an optional pattern description.',
 nimh+'borderline-personality-disorder'],
['Eating and body image','Feeding and eating disorders','Feeding or eating disorders',
 ['Eating very little or avoiding many foods because of texture, fear or worries about weight.',
 'Episodes of feeling unable to stop eating, sometimes followed by shame or secrecy.',
 'Trying to undo eating, feeling faint or showing changes in energy or growth. Body size alone cannot tell you how unwell someone is.'],
 'Ask about growth, changes at meals, sensory needs and fears around eating with appropriate caregiver input.',
 'These signs span several conditions. Check physical health promptly. Fainting or severe weakness needs urgent medical assessment.',
 nimh+'eating-disorders'],
['Alcohol and other substances','Substance-related and addictive disorders','Disorders due to substance use',
 ['Strong cravings, using more than intended or finding it hard to cut down.',
 'Use starts replacing regular activities or continues despite harm to health, work or relationships.',
 'Some people need more for the same effect or feel unwell when they stop.'],
 'Ask without blame about school, peers, safety and access to support. Explain the limits of privacy.',
 'Check what was used, how much, how often and when it was last used. Possible overdose or severe withdrawal needs emergency medical care.',
 apa+'addiction/what-is-addiction'],
['Sleep and insomnia','Insomnia disorder','Insomnia disorders (7A00–7A0Z)',
 ['Taking a long time to fall asleep even when there is time and space to sleep.',
 'Waking often or much earlier than planned and struggling to return to sleep.',
 'Daytime tiredness, irritability or difficulty paying attention.'],
 'Ask about bedtime routines, night waking, daytime behaviour and how much sleep is typical for the child’s age.',
 'Check sleep opportunity, shift work, pain, medicines and breathing during sleep. Distinguish feeling tired from needing very little sleep and feeling energetic.',
 'https://www.nhlbi.nih.gov/health/insomnia/symptoms'],
['Memory and thinking changes','Neurocognitive disorders','Neurocognitive disorders',
 ['Repeatedly forgetting recent events or getting lost in familiar places.',
 'New difficulty finding words, following a familiar task or making everyday decisions.',
 'A change in the help needed with daily routines, money or appointments.'],
 'For children, ask about learning and any loss of previously acquired skills. Seek paediatric assessment for a loss of skills.',
 'Compare with the person’s previous abilities. Check hearing, mood, sleep and medicines. Sudden confusion or new weakness is a medical emergency.',
 who+'dementia']
];
// Plain-language comparisons, in the same order as the named topics above.
const features=[
 ['Look for five or more symptoms in the same two weeks, including low mood or loss of interest. Ask what has changed from usual.','A depressive episode usually lasts at least two weeks. Explore mood, interest, thinking, energy and body changes together with their impact.'],
 ['Hard-to-control worry about several areas on most days for at least six months. Ask about tension, irritability, fatigue and sleep.','Broad worry or a persistent sense of apprehension lasts at least several months, more days than not. Ask how tension and worry interfere with life.'],
 ['Repeated unexpected panic attacks. At least one is followed by a month or more of worry about another attack or changes such as avoiding travel.','Repeated unexpected attacks, followed by persistent concern about another attack or behaviour aimed at preventing one. Explore disruption to daily life.'],
 ['Several symptoms must have been present before age 12. Look for persistent difficulty sustaining attention or controlling activity and impulses across at least two settings.','Look for a persistent pattern outside what is expected for age, beginning during development with evidence before age 12. Ask how demands and support change its expression across settings.'],
 ['Explore social reciprocity, nonverbal communication and relationships, alongside at least two kinds of restricted or repetitive behaviour, interests or sensory responses.','Explore persistent differences in reciprocal social communication and restricted, repetitive or inflexible patterns. Ask how these have appeared across development and affected daily life.'],
 ['Unwanted recurring thoughts or rituals, or both, consume time or cause substantial distress or impairment. Ask about silent rituals as well as visible ones.','Explore persistent obsessions or compulsions, including repeated mental acts. Ask how much time they take, how distressing they are and what they interrupt.'],
 ['After qualifying trauma, explore intrusion, avoidance, changes in mood or beliefs, and heightened reactivity. The pattern lasts more than a month. There are age-specific criteria for young children.','Explore three core features after an extremely threatening or horrific event: reliving it as happening now, avoiding reminders and a continuing sense of current threat. Symptoms persist for at least several weeks and impair functioning.'],
 ['Bipolar I requires a manic episode. For bipolar II, explore past hypomania and major depression with no history of mania. Ask about distinct changes in energy, sleep and judgement.','Type I includes a history of mania or a mixed episode. Type II includes hypomania and a depressive episode without a manic or mixed episode. Establish a timeline.'],
 ['For schizophrenia, explore delusions, hallucinations and disorganised speech alongside changes in motivation or behaviour. Continuous signs span at least six months.','For schizophrenia, characteristic symptoms must usually be present for at least one month. Ask about experiences of control, beliefs, perception and disorganised thinking. Other psychotic disorders have different requirements.'],
 ['Explore an enduring pattern across relationships, identity, emotion regulation and impulsivity. A single episode of distress gives insufficient history.','First consider enduring difficulties in self and interpersonal functioning and assess severity. A borderline pattern can be specified when its requirements are met.'],
 ['For example, in anorexia nervosa ask about restriction, significantly low weight, fear of weight gain or behaviour preventing gain, and how weight or shape is experienced.','For anorexia nervosa, explore low weight or qualifying rapid weight loss, behaviours that maintain low weight, and the importance or perception of weight and shape. Assess growth in children.'],
 ['For a substance use disorder, explore impaired control, effects on daily roles, risky use and physical adaptation over a 12-month period. Requirements depend on the substance.','Distinguish a harmful pattern of use from dependence. For dependence, explore loss of control, rising priority of use and physical features such as withdrawal.'],
 ['For insomnia disorder, sleep difficulty occurs at least three nights a week for at least three months despite sufficient opportunity, with daytime distress or impairment.','For chronic insomnia, explore difficulty falling or staying asleep despite opportunity, several times a week for at least three months, with daytime consequences.'],
 ['For major neurocognitive disorder, establish significant decline from previous ability that interferes with independence. Ask which everyday tasks now need help.','For dementia, establish an acquired decline in several areas of thinking that interferes with independence. Ask about the course and obtain a history from someone familiar when appropriate.']
];
window.symptomGuide=function(p,c,selected=0){
 const el=(parent,tag,text,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=text||'';parent.append(n);return n};
 const link=(parent,name,url)=>{const a=el(parent,'a',name+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer'};
 const section=el(p,'section','','symptomGuide');
 el(section,'h2','DSM-5-TR & ICD-11 · Signs and symptoms');
 if(c.crisis)el(section,'strong','Safety first. Follow the urgent guidance above before exploring symptoms.');
 el(section,'p','Choose a topic to read about common signs. These examples overlap across conditions. They are not a diagnosis or a full list of criteria.');
 const refs=el(section,'div','','manualLinks');
 link(refs,'DSM-5-TR overview · APA',apa+'what-is-the-dsm');
 link(refs,'ICD-11 clinical guide · WHO','https://www.who.int/publications/i/item/9789240077263');
 const label=el(section,'label','Symptom topic');
 const select=el(label,'select');select.setAttribute('aria-label','Symptom topic');
 select.add(new Option('General signs to explore','0'));
 topics.forEach(([name],i)=>select.add(new Option(name,String(i+1))));
 select.value=String(selected);
 const status=el(section,'details');el(status,'summary','Diagnosis recorded by the clinician');
 const state=el(status,'label','Current status'),pick=el(state,'select');
 ['Not assessed','Under assessment','Previously diagnosed','Clinician confirmed'].forEach(x=>pick.add(new Option(x)));
 const record=el(status,'label','Diagnosis and source, if known');el(record,'textarea');
 status.oninput=e=>e.stopPropagation();
 const content=el(section,'div');content.setAttribute('aria-live','polite');
 select.oninput=e=>e.stopPropagation();
 function render(){
  content.replaceChildren();
  const topic=topics[select.selectedIndex-1];
  el(content,'h3',topic?topic[0]+' · Common signs':'Common changes to ask about');
  const list=el(content,'ul');
  const signs=topic?topic[3]:['Mood and feelings — low mood, worry, irritability or loss of interest.','Body and daily routines — changes in sleep, appetite, energy or self-care.','Thinking and behaviour — trouble focusing, unusual experiences, withdrawing or acting differently.'];
  signs.forEach(s=>el(list,'li',s));
  if(topic){
   const grid=el(content,'div','','manualGrid');
   for(const [name,value] of [['DSM-5-TR',topic[1]],['ICD-11',topic[2]]]){
    const cell=el(grid,'div');el(cell,'strong',name);el(cell,'p',value);el(cell,'p',features[select.selectedIndex-1][name==='DSM-5-TR'?0:1]);
   }
   el(content,'small','Selected features for clinical discussion. Use the full manual for exclusions and diagnostic requirements.');
   const detail=el(content,'details');el(detail,'summary','Age and questions to explore');
   el(detail,'p',topic[4]);
   el(detail,'p',topic[5]);link(content,'Read about these symptoms',topic[6]);
  }else el(content,'p',c.minor?'Ask what has changed in play, school and home routines.':'Ask what changed, when it started and how it affects everyday life.');
 }
 select.onchange=render;render();
 return section;
};
})();
