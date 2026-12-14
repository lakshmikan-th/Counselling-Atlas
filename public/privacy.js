(()=>{
 'use strict';
 // Retire drafts saved by earlier releases. No replacement storage.
 try {sessionStorage.removeItem('atlas-case-draft-v1')} catch {}
 // Keep the Atlas page available while reading external sources and PDFs.
 function reference(link){
   if(!/^https?:$/.test(link.protocol)||(link.origin===location.origin&&!/\.pdf$/i.test(link.pathname)))return false;
   link.target='_blank';link.rel='noopener noreferrer';link.referrerPolicy='no-referrer';
   return true;
 }
 document.addEventListener('click',e=>{
   const link=e.target.closest?.('a[href]');
   if(!link||reference(link)||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   let outer=window;
   while(outer.frameElement?.closest('#resourceReader'))outer=outer.parent;
   const host=outer.document;
   if(link.classList.contains('authLink')){
     const drafts=host.querySelectorAll('#caseForm textarea,#priorities input,.noteBuilder textarea,#sheet textarea');
     if(Array.from(drafts).some(f=>f.value.trim())&&!confirm('Leaving to change accounts will clear this page’s draft. Continue?')){
       e.preventDefault();
       e.stopPropagation();
     }
     return;
   }
   const menu=link.closest('header,.readerHome');
   const isCase=link.origin===location.origin&&/\/case(?:\.html)?\/?$/.test(link.pathname);
   if(isCase&&host.querySelector('#caseForm')){
     if(outer!==window){e.preventDefault();e.stopPropagation();host.querySelector('#resourceReader').close()}
     return;
   }
   if(!menu)return;
   if(outer===window&&!host.querySelector('#caseForm')){
     if(link.pathname!==location.pathname&&Array.from(document.querySelectorAll('.noteBuilder textarea')).some(f=>f.value.trim())&&!confirm('Leaving will clear your therapist note. Continue?'))e.preventDefault();
     return;
   }
   const destination=link.matches('.brand,.readerHome')?new URL('./',location.href).href:link.href;
   e.preventDefault();e.stopPropagation();
   if(Array.from(host.querySelectorAll('#caseForm textarea,#priorities input,.noteBuilder textarea')).some(f=>f.value.trim())&&!confirm('Leaving this page will clear your case notes. Continue?'))return;
   outer.location.assign(destination);
 },true);
 const fields='textarea,input[type=search],input[type=text],input:not([type])';
 const prepare=f=>{
   f.setAttribute('autocomplete','off');
   f.setAttribute('autocorrect','off');
   f.setAttribute('spellcheck','false');
   f.setAttribute('translate','no');
   f.setAttribute('data-gramm','false');
   f.setAttribute('data-gramm_editor','false');
   f.setAttribute('data-enable-grammarly','false');
 };
 function scan(node){
   if(node.nodeType!==1)return;
   if(node.matches('a[href]'))reference(node);
   node.querySelectorAll('a[href]').forEach(reference);
   if(node.matches(fields))prepare(node);
   node.querySelectorAll(fields).forEach(prepare);
 }
 new MutationObserver(records=>{for(const r of records)for(const n of r.addedNodes)scan(n)}).observe(document.documentElement,{childList:true,subtree:true});
 scan(document.documentElement);
 document.addEventListener('submit',e=>e.preventDefault(),true);
 document.addEventListener('dragstart',e=>{if(!e.target.closest?.('a[href]'))e.preventDefault()},true);
 const words=new Map();
 // Only explicit spelling pairs. No predictive rewrites, names, or learned history.
 const pairs=`the teh thhe hte tthe
and adn annd
that taht thta
this thsi tihs
with wiht wtih
what waht whta
when whne wehn
which wich whcih
where wherre wheer
how hwo
your yuor yoru
you yuo yyou
they thye
their thier
them thme
have ahve hve
would woudl wuld
could coudl culd
should shoudl shuld
about abotu aobut
because becuase beacuse becasue
before beforre beofre
after afetr
again agian
really realy reallly
very veyr
from frmo
something somthing soemthing
sometimes sometiems
people poeple peopel
friend freind
family famliy
please plese pleae
today todya
tomorrow tommorow tommorrow
yesterday yesterdya
talk talke tlka
talking talkign
listen lisetn listne
listening listenign listning
understand understnad undestand undersatnd
understanding understaning
feeling feelign feling
feelings feeligns
feel feell
felt flet
help hepl
helpful helpfull
difficult dificult diffcult
difficulty difficutly
different diffrent differnt
important imporant imprtant
experience experiance expereince
anxiety anxity anxiey anxeity anxieity
anxious anxios anxiuos
depression depresion depresssion
depressed depresed
stress stess stres
stressed stresed
worried woried
scared scraed
lonely lonley
sleep slepe
relationship realtionship relatioship relatonship
relationships realtionships
emotion emtion emotoin
emotions emotiosn
emotional emotinal
behaviour behavour behvaiour
thought thoght thougth
thoughts thoghts thougths toughts
client cleint clietn clintt clinet
clients cleints clinets
session sesion sesssion sessoin
sessions sesions
counselling counslling councellling counceling counsellig
counsellor counsllor councellor
therapy therpay theraphy
therapist therpist therapits
psychologist psycologist psychlogist
mindfulness minfulness mindfullness mindfluness
grounding grouding
technique techinque techique techniqe
techniques techinques techiques techsniques
activity activty acitivity
worksheet workshet
practice pratice practcie
question qustion quesiton questoin
response responce respose reponse
reply repyl relpy
situation sutiuation situtation situaton
suggestion sugestion
safety saftey safty
confidential confiedital confidencial
support suport suppport
pressure presure
problem probelm problme
work wrok
school shcool
study sutdy
breathing breathign
comfortable comforable
communication communciation
learning lerning learnign
explain expalin
receive recieve
believe beleive
remember rememeber
happened happend happenned
always alwyas
usually usally
together togther
thank thnak tahnk
thanks thnaks`;
 for(const row of pairs.split('\n')){const [right,...typos]=row.split(' ');for(const t of typos)words.set(t,right)}
 let enabled=true,undo=null,bar;
 function status(){
   if(!bar){
     bar=document.createElement('button');bar.type='button';bar.className='localTyping';
     bar.addEventListener('pointerdown',e=>e.preventDefault());
     bar.onclick=()=>{enabled=!enabled;undo=null;status()};
     document.body.append(bar);
   }
   bar.hidden=false;
   bar.textContent=undo?'Corrected · Backspace to undo':'Local autocorrect · '+(enabled?'On':'Off');
   bar.setAttribute('aria-pressed',String(enabled));
   bar.title='Common English typos only. No text is sent for correction. Click to switch on or off.';
 }
 document.addEventListener('focusin',e=>{if(e.target.matches(fields)){prepare(e.target);status()}});
 document.addEventListener('focusout',()=>{undo=null;setTimeout(()=>{if(bar&&!document.activeElement.matches(fields+',.localTyping'))bar.hidden=true},0)});
 document.addEventListener('reset',()=>{undo=null;if(bar)bar.hidden=true},true);
 document.addEventListener('input',e=>{
   const f=e.target;if(!f.matches(fields))return;
   if(undo){undo=null;status()}
   if(!enabled||e.isComposing||!['insertText','insertLineBreak','insertParagraph'].includes(e.inputType)||f.selectionStart!==f.selectionEnd)return;
   const end=f.selectionStart;
   const match=f.value.slice(Math.max(0,end-40),end).match(/(?:^|\s|[“"(])([a-zA-Z]+)([\s.,!?;:])$/u);
   if(!match)return;
   const original=match[1],to=words.get(original.toLowerCase());
   if(!to||!/^([A-Z]?[a-z]+)$/.test(original))return;
   const fixed=/^[A-Z]/.test(original)?to[0].toUpperCase()+to.slice(1):to;
   const start=end-original.length-1;
   f.setRangeText(fixed,start,end-1,'preserve');
   undo={f,start,original,fixed,at:start+fixed.length+1};status();
 },true);
 document.addEventListener('beforeinput',e=>{
   const u=undo,f=e.target;
   if(!u||u.f!==f||e.inputType!=='deleteContentBackward'||!e.cancelable||f.selectionStart!==u.at||f.selectionEnd!==u.at||f.value.slice(u.start,u.at-1)!==u.fixed)return;
   e.preventDefault();undo=null;f.setRangeText(u.original,u.start,u.at-1,'preserve');status();
   f.dispatchEvent(new Event('input',{bubbles:true}));
 },true);
 window.addEventListener('pagehide',()=>{undo=null;document.querySelectorAll(fields).forEach(f=>f.value='')});
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
})();
