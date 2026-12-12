window.sessionActivities=[];
(() => {
  const records=window.sessionActivities;
  const button=(label,handler)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=handler;return b};
  function init(){
    const root=document.getElementById('activities');
    root.innerHTML='<h2>Session activities</h2><p>Choose a session activity or a fictional counsellor rehearsal. Training exercises are for learning and supervision only.</p><div class="act-tools"><label>Activity type<select id="actType"><option value="">All activities</option><option value="session">Session activities</option><option value="training">Counsellor rehearsals</option></select></label><label>Session goal<select id="actFamily"></select></label><label>Find an activity<select id="actPick"></select></label><label>Search by keyword<input id="actSearch" type="search" placeholder="Try boundaries or thoughts"></label></div><p id="actCount" role="status"></p><div id="actList"></div><button id="actMore">Show more activities</button>';
    const filter=document.getElementById('actFamily'),query=document.getElementById('actSearch'),list=document.getElementById('actList'),more=document.getElementById('actMore');
    const type=document.getElementById('actType');const pick=document.getElementById('actPick');
    const mindfulNames=new Set(window.techniques.filter(t=>t.mindful).map(t=>t.name));
    const isMindful=a=>a.suggestions.some(s=>mindfulNames.has(s.technique));
    filter.add(new Option('All goals',''));
    families.forEach((f,i)=>filter.add(new Option(f==="Mindfulness"?"Mindfulness":goals[i],f)));
    // Alternate families in the initial view so every goal has an entry point.
    const byFamily=families.map(f=>records.filter(a=>a.family===f));
    const ordered=Array.from({length:Math.max(...byFamily.map(x=>x.length))},(_,i)=>byFamily.map(arr=>arr[i]).filter(Boolean)).flat();
    let limit=6;
    function render(){
      const q=query.value.trim().toLowerCase();
      const hits=ordered.filter(a=>(!type.value||Boolean(a.training)===(type.value==="training"))&&(!filter.value||a.family===filter.value||(filter.value==='Mindfulness'&&isMindful(a)))&&[a.title,a.family,isMindful(a)?'mindfulness':'',a.prompt,...a.suggestions.map(x=>x.technique)].join(' ').toLowerCase().includes(q));
      const selected=pick.value;
      pick.replaceChildren(new Option(hits.length?'Choose an activity ('+hits.length+')':'No matching activities',''));
      pick.disabled=!hits.length;
      for(const a of hits.slice().sort((a,b)=>a.title.localeCompare(b.title))){
        pick.add(new Option(a.title+' · '+a.minutes+' min','activity-'+slug(a.title)));
      }
      if(selected&&hits.some(a=>'activity-'+slug(a.title)===selected))pick.value=selected;
      list.replaceChildren();
      for(const a of hits.slice(0,limit)){
        const b=button('',()=>go('activity-'+slug(a.title)));b.className='act-card';b.dataset.goal=a.family;
        const tag=document.createElement('small'),title=document.createElement('strong'),prompt=document.createElement('span');
        tag.textContent=a.family+' · '+a.minutes+' min';title.textContent=a.title;prompt.textContent=a.prompt;b.append(tag,title,prompt);list.append(b);
      }
      document.getElementById('actCount').textContent=hits.length?'Showing '+Math.min(limit,hits.length)+' of '+hits.length+' activities':'No activities match. Try another word or session goal.';
      more.hidden=limit>=hits.length;
    }
    pick.onchange=()=>{if(pick.value){const route=pick.value;pick.value='';go(route)}};
    type.onchange=filter.onchange=query.oninput=()=>{limit=6;render()};more.onclick=()=>{limit+=12;render()};render();
  }
  function show(a,body){
    const list=(tag,items)=>'<'+tag+'>'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</'+tag+'>';
    body.innerHTML='<div class="activity-sheet" data-goal="'+esc(a.family)+'"><p>'+esc(a.prompt)+'</p><h3>Try it</h3>'+list('ol',a.steps)+'<h3>Reflect together</h3>'+list('ul',a.debrief)+'</div><button class="act-print">Print activity</button><div class="act-clinician"><h3>Related techniques</h3><p>Check the scope and precautions of each guide.</p>'+a.suggestions.map(s=>'<div><p>'+esc(s.when)+'</p>'+chip(data.find(t=>t.name===s.technique))+'</div>').join('')+'</div>';
    body.querySelector('.act-print').onclick=()=>{
      document.body.classList.add('print-activity');window.addEventListener('afterprint',()=>document.body.classList.remove('print-activity'),{once:true});window.print();
    };
  }
  window.initActivities=init;window.showActivity=show;
})();
