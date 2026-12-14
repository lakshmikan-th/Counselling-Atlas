(()=>{
 const library=window.sessionActivities;
 for(const t of window.techniques){
 if(library.some(a=>a.suggestions.some(s=>s.technique===t.name)))continue;
 const type=t.special?'Supervision':t.family==='Relational'?'Role-play':t.family==='Cognitive'?'Thinking aloud':t.family==='Mindfulness'?'Choice of focus':'Practice lab';
 const steps=t.special?[t.scene,t.practice,t.pause]:[
  'In pairs, one person reads the client’s line. “'+t.reply+'”',
  'The other asks permission, then explains the aim in everyday words. “'+window.simpleGoals[t.name]+'.”',
  'The first person interrupts with a concern. Pause and ask what they would prefer.',
  'Switch roles and try again. Watch for this mistake — '+t.mistake];
 library.push({family:t.family,title:type+' · '+t.name,minutes:t.special?10:5,training:true,prompt:t.special?'Supervisor discussion · '+t.exercise:t.scene,steps,debrief:[t.special?'What expertise or supervision does this require?':t.follow,t.special?t.mistake:'Which words gave the client room to say no?'],suggestions:[{technique:t.name,when:'Review the linked guide and its limits.'}]})
 }
})();
