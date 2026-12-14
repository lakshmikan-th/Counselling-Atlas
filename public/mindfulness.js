(()=>{
 const all=window.techniques;
 const collection=new Set(['Gentle breathing','Making room','Urge surfing','Continuous observer exercise','Dropping anchor','Self-kindness','Giving and receiving compassion','Soften, soothe, allow','Savouring walk','Wise mind decision','Mindful body scan','Mindful eating','Mindful walking','Mindfulness of sounds','Three-minute breathing space','Mindful movement','Loving-kindness meditation','Mindful noting','Leaves on a stream','Mountain meditation']);
 for(const t of all){t.mindful=collection.has(t.name)}
 const source='VA National Center for PTSD · Mindful breathing',url='https://www.ptsd.va.gov/gethelp/captions/Track02_MindfulBreathing.pdf';
 all.push({name:'Mindful breathing',family:'Grounding',group:'Attention practice',mindful:true,source,url,sequenceSource:source,sequenceUrl:url,summary:'Practise returning attention to the natural breath when the mind wanders.',steps:['Find a supported position. Keep your eyes open if you prefer.','Notice where breathing is easiest to feel, perhaps at the nose or abdomen. Let the breath move naturally.','Follow the sensations of one in-breath and one out-breath.','When you notice your attention drifting, acknowledge it gently and return to the next breath. Repeat at your own pace.','Look around the room again. If focusing inward feels uncomfortable, stop or switch to an external sound.'],prompt:'Where do you notice the breath most easily?',example:'While preparing for a meeting, a client notices a rehearsal of what to say and returns to the feeling of air at the nose.',check:'What was it like to notice wandering and come back?'});
 function brief(name,base,summary,steps,prompt,example,check){
 const t=all.find(x=>x.name===base);
 all.push({name,group:t.group,family:t.family,mindful:true,source:'Atlas adaptation of '+base+' · '+t.source,url:t.url,summary,steps,prompt,example,check});
 }
 brief('Mindful listening pause','Mindfulness of sounds','Take a brief pause in conversation using a sound in the room.',['Agree on a short pause and choose a neutral, comfortable sound.','Listen for a change in pitch, volume or distance. If the sound is unpleasant, stop or switch to a visual detail.','Notice any urge to explain the sound and return to listening.','Bring attention back to the conversation and decide where to resume.'],'Would you like to pause and listen for a moment?','A student notices the hum of a fan between two difficult topics.','Did the pause help you return to the conversation, or would you prefer to keep talking?');
 brief('Thought observation pause','Mindful noting','Notice a recurring thought during a short discussion without trying to settle it.',['Ask permission to pause with a manageable thought. Leave distressing details aside.','Invite a short label such as “replaying” or “planning”.','Notice whether the thought stays or shifts. There is no need to make it go away.','Return to the room and ask what deserves attention next. Stop if the exercise feels uncomfortable.'],'What name would you give what your mind is doing just now?','After an argument, a client notices “rehearsing my reply” and chooses to discuss what felt hurtful.','Did the label fit your experience?');
 brief('One-step walking pause','Mindful walking','Explore a moment of attention during a familiar transition.',['Choose a clear, stable space. Stay seated and notice a point of contact if preferred.','Notice the support underneath you before moving.','If comfortable, take one ordinary step and notice the shift in pressure. Keep your eyes open.','Pause and look ahead before continuing.'],'What changed as your weight shifted?','On the way to a desk, a student notices the change in pressure under one foot.','Would this fit a transition in your day?');
 for(const t of all.filter(t=>t.mindful)){
   t.originalFamily=t.family;
   t.family='Mindfulness';
   t.group=/breathing/.test(t.name)?'Breath awareness':
     /walking|movement|body scan|Savouring/.test(t.name)?'Body and movement':
     /kindness|compassion|Soften/.test(t.name)?'Compassion':
     /sounds|listening|eating|anchor/.test(t.name)?'Sensory awareness':
     'Thoughts and feelings';
 }
})();
