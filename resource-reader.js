(() => {
 const reader=document.querySelector('#resourceReader');
 const frame=reader.querySelector('iframe');
 const back=document.querySelector('#returnHere');
 const isCase=!!document.querySelector('#case');
 back.textContent=isCase?'Back to case':'Back to results';
 const home=document.createElement('a');
 home.href='./';home.textContent='Home';home.className='readerHome';
 back.after(home);
 back.onclick=()=>reader.close();
 reader.onclose=()=>frame.removeAttribute('src');
 document.addEventListener('click',event=>{
  const a=event.target.closest(isCase?'#case a':'#sheet a');
  if(!a || a.target==="_blank" || event.ctrlKey || event.metaKey || a.origin!==location.origin)return;
  if(a.pathname===location.pathname && a.hash==='#case')return;
  event.preventDefault();frame.src=a.href;reader.showModal();back.focus();
 });
 window.addEventListener('message',event=>{if(event.source===frame.contentWindow&&event.origin===location.origin&&event.data==='atlas-return')reader.close()});
 function tabs(){
  if(isCase)return;
  const fill=location.hash==='#worksheets'||location.hash.startsWith('#sheet-');
  document.querySelector('#worksheets').hidden=!fill;
  document.querySelector('#pdfs').hidden=fill;
  document.querySelectorAll('.tabs a').forEach((a,i)=>a.setAttribute('aria-current',Boolean(i)===fill?'page':'false'));
 }
 tabs();window.addEventListener('hashchange',tabs);
})();
