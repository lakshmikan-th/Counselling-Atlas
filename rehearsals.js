(()=>{
 const library=window.sessionActivities;
 for(const t of window.techniques){
 if(library.some(a=>a.suggestions.some(s=>s.technique===t.name)))continue;
 const type=t.special?'Supervision':t.family==='Relational'?'Role-play':t.family==='Cognitive'?'Thinking aloud':t.family==='Mindfulness'?'Choice of focus':'Practice lab';
 const steps=t.special?['Read the fictional case. '+(t.example||t.summary),'Identify what you would need to clarify. '+t.ready,'Discuss this caution with your supervisor. '+t.pause,'Explain when you would defer the work or refer. Do not enact the procedure.']:
 ['Read the fictional scenario. '+(t.example||t.summary),'Practise introducing the goal in everyday words. '+t.summary,t.drill,'Imagine the client says “'+t.reply+'” Offer a choice that leaves room to decline.'];
 library.push({family:t.family,title:type+' · '+t.name,minutes:t.special?10:5,training:true,prompt:'Atlas training exercise for '+t.name+'. Use a fictional case only.',steps,debrief:[t.special?'What expertise or supervision does this require?':t.follow,'How would you avoid this pitfall? '+t.mistake],suggestions:[{technique:t.name,when:'Review the linked guide and its limits.'}]})
 }
})();
