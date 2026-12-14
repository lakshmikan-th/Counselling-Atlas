function sessionReview(){
 const v=get('formView');v.replaceChildren();
 const story=get('story').value.trim(),values=prompts.map((_,i)=>get('context'+i).value.trim());
 const [present,background,trigger,cycle,support,duration,impact,tried,preference,safety,goal,intervention,response,plan]=values;
 const focus=present||story;
 const title=x=>el('h3',x,v),para=x=>el('p',x,v);
 if(!story&&!values.some(Boolean)){para('Add a short discussion or a formulation note to start your review.');return}
 const safe=reviewSafety(),c=profile();
 title('Session review');el('small','Based on your notes. Check each interpretation with the client. Blank fields are left open.',v);
 if(!safe){para('Pause routine planning. Review the safety guidance and your service’s procedures before continuing.');link(v,'Read safety guidance','learning.html#safety')}
 if(story)el('blockquote',story,v);
 if(!safe){get('safetyMessage').scrollIntoView({block:'start'});return}
 title('What the client wants');
 para(goal||'The goal has not been recorded. Ask what would make the conversation useful today.');
 if(values[14]||values[15]){title('Assessment notes');if(values[14])para('Recorded diagnosis as entered · '+values[14]);if(values[15])para('Still to check · '+values[15]);para('Verify the source and fit with a qualified professional. Atlas has not confirmed a diagnosis.')}
 const browse=el('button','View DSM-5-TR & ICD-11 symptoms',v);browse.type='button';browse.onclick=()=>get('showSymptoms').click();
 title('Working formulation · 5Ps');
 const questions=['What would the client most like to change?','What background or experiences might help us understand this?','What changed around the time this started?','What helps briefly but may make things harder later?','Who or what helps, even a little?'];
 [focus,background,trigger,cycle,support].forEach((x,i)=>{el('strong',prompts[i].split(' · ')[0],v);para(x||'To explore · '+questions[i])});
 if(duration||impact||preference){title('Context and impact');for(const [label,val] of [['Timing',duration],['Day-to-day impact',impact],['Preferences and context',preference]])if(val){el('strong',label,v);para(val)}}
 title('What happened in the session');
 for(const [label,val,fallback] of [['Earlier attempts',tried,'What has the client already tried?'],['Your response or intervention',intervention,'What did you say or try together?'],['Client feedback',response,'What did the client say or do afterwards?'],['Safety and consultation',safety,'No notes recorded. Check directly rather than assuming safety.']]){el('strong',label,v);para(val||fallback)}
 if(!safe)return;
 title('Possible connections to check');
 if(trigger&&cycle)para('You noted “'+trigger+'” as a recent change and “'+cycle+'” as a possible ongoing pattern. What happens between these two, and when is it different?');
 else if(cycle)para('You identified “'+cycle+'”. What usually happens just before it, and what changes immediately afterwards?');
 else if(trigger)para('Since “'+trigger+'”, what has changed in the client’s routine, thoughts or relationships?');
 else para('Ask for one recent example. What happened before it, how did the client respond and what followed?');
 if(support)para('You identified “'+support+'” as a resource. When has it helped, and would the client like to draw on it again?');
 title('How did your response land?');
 const hurt=/felt worse|made (?:it|me|things) worse|more (?:afraid|anxious|upset)|judged|dismissed|pressured|unheard|not heard|didn.t listen|asked (?:me|you) to stop|not listening|misunderstood|pushed too (?:far|hard)|too fast|uncomfortable/i.test(response.replace(/(?:not|never|no longer|didn.t feel|did not feel) (?:judged|dismissed|uncomfortable|pressured|misunderstood|unheard)/gi,""));
 const missed=/did(?:n.t| not) help|not helpful|no better|not better|no change|nothing changed|no difference|didn.t work|wasn.t helpful|not useful|no improvement/i.test(response);
 const quiet=/silent|quiet|withdrew|shrug|stopped talking|shut down|went still/i.test(response);
 const helped=/\b(helped|helpful|better|relieved|calmer|useful|easier|lighter|less anxious|felt heard)\b/i.test(response.replace(/(?:not|never|wasn.t|didn.t|no|did not) (?:feel |any |very )?(?:helpful|better|useful|calmer|easier|helped|felt heard)/gi,''));
 const mismatch=/listen|no advice|didn.t want advice/i.test(preference+' '+goal)&&/gave advice|told (?:her|him|them|the client) to|offered (?:advice|solutions)|suggested/i.test(intervention);
 if(mismatch)para('They mentioned listening, and you offered a solution. Check whether they wanted ideas at that point. “I moved into suggestions. Would you prefer that I just listen?”');
 if(!response)para('There is no client feedback yet. Before repeating the exercise, ask “What was that like for you?”');
 else if(hurt) {
 para('Something may have felt wrong between you. Check this before trying another exercise. Give them room to disagree.');
 para('“I’m sorry this felt difficult. We can stop. If you want to tell me, what did I miss?”');
 }else if(missed)para('They may have noticed little change. Ask “Was it the timing, the exercise itself, or something else?” Let them decide whether to change it or leave it.');
 else if(quiet)para('Silence can mean many things. Give them time. “We can sit quietly, or stop here if you prefer.” Avoid treating silence as agreement.');
 else if(helped)para('They describe a possible benefit. Ask “Which part helped, and did it last after we finished?” A change in the moment may not carry over to daily life.');
 else para('Their response could mean several things. Ask “What was useful, if anything, and what would you change?”');
 if(helped&&(hurt||quiet||missed||/\b(but|although|yet)\b/i.test(response)))para('There may be more than one side to this. Ask which part to keep and which part to leave out.');
 if(goal&&response)para('Return to their goal of “'+goal+'”. What would they notice in an ordinary day if things were moving that way?');
 if((hurt||missed||mismatch)&&plan)para('Before carrying out the agreed plan, check whether they still want it after this experience.');
 title('What might you be missing?');
 para(cycle?'Think of a time when “'+cycle+'” did not happen. What was different? Could pressure at home, work or school explain part of the pattern?':'What else could explain what happened? Ask what was going on around them before drawing a conclusion.');
 const r=sessionGuide.response([story,present].filter(Boolean).join('. '),1,c);
 if(focus&&(!c.minor||r.tip)&&!hurt&&!quiet&&!missed&&!mismatch&&!r.risks.length){title('A possible follow-up');el('blockquote',r.reply,v);para(r.reason);}
 if(!c.minor&&!c.unclear&&chosen.size&&!hurt&&!mismatch&&!missed&&!quiet&&!r.tip){title('Techniques selected for discussion');for(const t of chosen){el('strong',t.name,v);para(t.summary+' '+t.pause);para('Review together · '+t.follow)}}
 title(hurt||mismatch||missed?'Plan to check together':'Next session');para(plan||'No agreed plan recorded. Ask what the client wants to revisit and how you will check whether it helped.');
 const gaps=[!focus&&questions[0],!goal&&'What would the client like to take away?',!impact&&'How is this affecting everyday life?',!cycle&&questions[3],!support&&questions[4],!response&&'How did the client experience your response?',!preference&&'What would make the next conversation more comfortable?'].filter(Boolean);
 if(gaps.length){el('strong','Open questions',v);const ul=el('ul','',v);gaps.slice(0,3).forEach(x=>el('li',x,ul))}
 title('For supervision');para(intervention?'What led you to choose this response, and what might you try if the client says it did not fit?':'Where did you feel uncertain, and what would you like to discuss with a supervisor?');
}
