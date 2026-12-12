(()=>{
 const form=get('caseForm'),status=get('draftStatus');
 const notice='Only on this page. Reloading or closing it clears your notes. Use Clear case when finished.';
 status.textContent=notice;
 form.addEventListener('input',()=>status.textContent=notice);
 form.addEventListener('reset',()=>{
   get('formulation').open=false;
   get('safetyMessage').replaceChildren();
   status.textContent='Case, formulation and selections cleared.';
 });
 // Keep the original page open while reading other Atlas sections.
 for(const a of document.querySelectorAll('header a')){
   if(a.pathname===location.pathname)a.href='#case';
   else {a.rel='noopener noreferrer'}
 }
 window.addEventListener('hashchange',()=>{if(location.hash==='#formulation')get('formulation').open=true});
})();
