/* Dictionaries cover primary navigation and reading controls. Optional prose
   translation is performed entirely by the browser's local language model. */
(() => {
  const selector = document.querySelector('#lang');
  const notice = document.querySelector('#langStatus');
  if (!selector || !notice) return;
  const labels = {
    en:'Wheel|Watch|Experiments|Quiz|Habits|Mine|Index|The counselling|technique wheel.|Watch a demo|Try an experiment|Take the quiz|Interactive map|Show full wheel|Explore a random technique|Watch a session unfold|Six ways into a session|Technique index|Spot the technique|Habits for the session|My techniques|With a demo|Show definitions|Search techniques or topics…|Reading language|About the sources|Print one-page checklist|Previous|Next step|Save technique|Close guide|Search techniques or topics|Grounding|Cognitive|Behavioural|Emotional|Relational|Values|All|Read source',
    ta:'சக்கரம்|காணொளிகள்|பயிற்சிகள்|வினாடி வினா|பழக்கங்கள்|சேமித்தவை|பட்டியல்|உளவியல் ஆலோசனை|நுட்பச் சக்கரம்.|செயல்விளக்கம் காண்க|ஒரு பயிற்சியை முயலுங்கள்|வினாடி வினாவைத் தொடங்குக|ஊடாடும் வரைபடம்|முழுச் சக்கரத்தைக் காட்டு|ஏதேனும் ஒரு நுட்பத்தைப் பாருங்கள்|ஆலோசனை உரையாடலைப் பாருங்கள்|அமர்வைத் தொடங்க ஆறு வழிகள்|நுட்பப் பட்டியல்|நுட்பத்தைக் கண்டறியுங்கள்|அமர்வுக்கான பழக்கங்கள்|நான் சேமித்த நுட்பங்கள்|செயல்விளக்கத்துடன்|விளக்கங்களைக் காட்டு|நுட்பம் அல்லது தலைப்பைத் தேடுக…|வாசிப்பு மொழி|ஆதாரங்கள் பற்றி|ஒரு பக்கச் சரிபார்ப்புப் பட்டியலை அச்சிடுக|முந்தையது|அடுத்த படி|நுட்பத்தைச் சேமி|வழிகாட்டியை மூடு|நுட்பம் அல்லது தலைப்பைத் தேடுக|நிகழ்காலத்தில் கவனத்தை நிலைநிறுத்துதல்|சிந்தனை சார்ந்தவை|நடத்தை சார்ந்தவை|உணர்வு சார்ந்தவை|உறவு சார்ந்தவை|வாழ்க்கை மதிப்புகள்|அனைத்தும்|ஆதாரத்தைப் படிக்க',
    hi:'चक्र|वीडियो|अभ्यास|प्रश्नोत्तरी|आदतें|मेरे संग्रह|सूची|परामर्श की|तकनीकों का चक्र।|उदाहरण देखें|एक अभ्यास आज़माएँ|प्रश्नोत्तरी शुरू करें|संवादात्मक मानचित्र|पूरा चक्र दिखाएँ|कोई एक तकनीक देखें|सत्र का उदाहरण देखें|सत्र शुरू करने के छह तरीके|तकनीकों की सूची|तकनीक पहचानें|सत्र की आदतें|मेरी तकनीकें|वीडियो सहित|परिभाषाएँ दिखाएँ|तकनीक या विषय खोजें…|पढ़ने की भाषा|स्रोतों के बारे में|एक पृष्ठ की सूची प्रिंट करें|पिछला|अगला चरण|तकनीक सहेजें|मार्गदर्शिका बंद करें|तकनीक या विषय खोजें|वर्तमान पर ध्यान|संज्ञानात्मक|व्यवहार संबंधी|भावनात्मक|संबंधों से जुड़ी|मूल्य|सभी|स्रोत पढ़ें',
    el:'Τροχός|Βίντεο|Ασκήσεις|Κουίζ|Συνήθειες|Συλλογή|Ευρετήριο|Ο τροχός των|τεχνικών συμβουλευτικής.|Δείτε ένα παράδειγμα|Δοκιμάστε μια άσκηση|Ξεκινήστε το κουίζ|Διαδραστικός χάρτης|Πλήρης τροχός|Τυχαία τεχνική|Δείτε μια συνεδρία|Έξι αφετηρίες για μια συνεδρία|Ευρετήριο τεχνικών|Αναγνωρίστε την τεχνική|Συνήθειες για τη συνεδρία|Οι τεχνικές μου|Με βίντεο|Εμφάνιση ορισμών|Αναζήτηση τεχνικών ή θεμάτων…|Γλώσσα ανάγνωσης|Σχετικά με τις πηγές|Εκτύπωση μονοσέλιδης λίστας|Προηγούμενο|Επόμενο βήμα|Αποθήκευση τεχνικής|Κλείσιμο οδηγού|Αναζήτηση τεχνικών ή θεμάτων|Γείωση|Γνωστικές|Συμπεριφορικές|Συναισθηματικές|Σχεσιακές|Αξίες|Όλες|Διαβάστε την πηγή',
    es:'Rueda|Vídeos|Ejercicios|Cuestionario|Hábitos|Guardadas|Índice|La rueda de|técnicas de orientación.|Ver una demostración|Probar un ejercicio|Iniciar el cuestionario|Mapa interactivo|Mostrar la rueda completa|Explorar una técnica al azar|Ver una sesión de ejemplo|Seis puntos de partida para una sesión|Índice de técnicas|Identifica la técnica|Hábitos para la sesión|Mis técnicas|Con demostración|Mostrar definiciones|Buscar técnicas o temas…|Idioma de lectura|Acerca de las fuentes|Imprimir la lista de una página|Anterior|Siguiente paso|Guardar técnica|Cerrar guía|Buscar técnicas o temas|Anclaje|Cognitivas|Conductuales|Emocionales|Relacionales|Valores|Todas|Leer la fuente',
    fr:'Roue|Vidéos|Exercices|Quiz|Habitudes|Favoris|Index|La roue des|techniques de consultation.|Voir une démonstration|Essayer un exercice|Commencer le quiz|Carte interactive|Afficher toute la roue|Explorer une technique au hasard|Observer une séance|Six façons d’aborder une séance|Index des techniques|Identifier la technique|Habitudes de séance|Mes techniques|Avec démonstration|Afficher les définitions|Rechercher une technique ou un sujet…|Langue de lecture|À propos des sources|Imprimer la liste sur une page|Précédent|Étape suivante|Enregistrer la technique|Fermer le guide|Rechercher une technique ou un sujet|Ancrage|Cognitives|Comportementales|Émotionnelles|Relationnelles|Valeurs|Toutes|Lire la source',
    de:'Rad|Videos|Übungen|Quiz|Routinen|Merkliste|Verzeichnis|Das Rad der|Beratungstechniken.|Ein Beispiel ansehen|Eine Übung ausprobieren|Quiz starten|Interaktive Karte|Ganzes Rad anzeigen|Zufällige Technik erkunden|Eine Sitzung ansehen|Sechs Einstiege in eine Sitzung|Technikverzeichnis|Technik erkennen|Routinen für die Sitzung|Meine Techniken|Mit Beispielvideo|Definitionen anzeigen|Techniken oder Themen suchen…|Lesesprache|Über die Quellen|Einseitige Checkliste drucken|Zurück|Nächster Schritt|Technik merken|Leitfaden schließen|Techniken oder Themen suchen|Erdung|Kognitiv|Verhalten|Emotionen|Beziehungen|Werte|Alle|Quelle lesen',
    it:'Ruota|Video|Esercizi|Quiz|Abitudini|Salvate|Indice|La ruota delle|tecniche di consulenza.|Guarda una dimostrazione|Prova un esercizio|Inizia il quiz|Mappa interattiva|Mostra tutta la ruota|Esplora una tecnica a caso|Guarda un esempio di colloquio|Sei modi per iniziare un colloquio|Indice delle tecniche|Riconosci la tecnica|Abitudini per il colloquio|Le mie tecniche|Con dimostrazione|Mostra definizioni|Cerca tecniche o argomenti…|Lingua di lettura|Informazioni sulle fonti|Stampa la lista su una pagina|Indietro|Passo successivo|Salva tecnica|Chiudi la guida|Cerca tecniche o argomenti|Radicamento|Cognitive|Comportamentali|Emotive|Relazionali|Valori|Tutte|Leggi la fonte'
  };
  const messages = {
    ta:['வழிசெலுத்தல் தமிழில் உள்ளது. இந்த உலாவியில் தானியங்கு மொழிபெயர்ப்பு கிடைக்காததால் மற்ற உள்ளடக்கம் ஆங்கிலத்தில் உள்ளது.','சாதனத்தில் வாசிப்புக்கான மொழிபெயர்ப்பு தயாராகிறது…','சாதனத்திலேயே தானியங்கு மொழிபெயர்ப்பு நடைபெறுகிறது. நுட்பப் பெயர்கள், வரைபடம் மற்றும் காணொளிகள் ஆங்கிலத்தில் இருக்கலாம். அசலைப் படிக்க EN என்பதைத் தேர்வுசெய்யவும்.'],
    hi:['नेविगेशन हिन्दी में है। इस ब्राउज़र में स्थानीय अनुवाद उपलब्ध नहीं है, इसलिए बाकी सामग्री अंग्रेज़ी में है।','डिवाइस पर अनुवाद तैयार हो रहा है…','डिवाइस पर स्वचालित अनुवाद चालू है। तकनीकों के नाम, मानचित्र और वीडियो अंग्रेज़ी में रह सकते हैं। मूल पाठ के लिए EN चुनें।'],
    el:['Η πλοήγηση είναι στα ελληνικά. Η τοπική μετάφραση δεν είναι διαθέσιμη και το υπόλοιπο υλικό παραμένει στα αγγλικά.','Προετοιμασία τοπικής μετάφρασης…','Αυτόματη μετάφραση στη συσκευή. Ονόματα τεχνικών, χάρτης και βίντεο μπορεί να παραμένουν στα αγγλικά. Επιλέξτε EN για το πρωτότυπο.'],
    es:['La navegación está en español. Este navegador no ofrece traducción local y el resto del contenido sigue en inglés.','Preparando la traducción en el dispositivo…','Traducción automática en este dispositivo. Los nombres, el mapa y los vídeos pueden seguir en inglés. Selecciona EN para consultar el original.'],
    fr:['La navigation est en français. La traduction locale est indisponible dans ce navigateur et le reste du contenu reste en anglais.','Préparation de la traduction sur l’appareil…','Traduction automatique sur cet appareil. Les noms, la carte et les vidéos peuvent rester en anglais. Sélectionnez EN pour lire l’original.'],
    de:['Die Navigation ist auf Deutsch. Dieser Browser bietet keine lokale Übersetzung. Die übrigen Inhalte bleiben auf Englisch.','Lokale Übersetzung wird vorbereitet…','Automatische Übersetzung auf diesem Gerät. Namen, Karte und Videos können auf Englisch bleiben. EN zeigt das Original.'],
    it:['La navigazione è in italiano. La traduzione locale non è disponibile in questo browser e gli altri contenuti restano in inglese.','Preparazione della traduzione sul dispositivo…','Traduzione automatica su questo dispositivo. Nomi, mappa e video possono restare in inglese. Seleziona EN per leggere l’originale.']
  };
  const keys=labels.en.split('|');
  const dictionaries=Object.fromEntries(Object.entries(labels).map(([code,row])=>[code,new Map(row.split('|').map((v,i)=>[keys[i],v]))]));
  const omit='script,style,svg,option,[translate="no"],#langStatus,textarea,video,.brand,footer a[href^="http"],[contenteditable="true"]';
  let language='en',session=null,revision=0,pumping=false;
  const originals=new WeakMap(),attrs=new WeakMap(),pending=new Set(),cache=new Map();
  function observeString(record,current){if(!record || current!==record.shown)return {source:current,shown:current};return record}
  function lookup(raw){
    const clean=raw.trim().replace(/^▶\s*/,''),prefix=raw.match(/^\s*▶\s*/)?.[0]||'';
    const label=dictionaries[language].get(clean);
    return label ? raw.replace(raw.trim(),prefix.trim()+(prefix?' ':'')+label) : null;
  }
  function display(n,record,value){
    record.shown=value;
    if(n.data!==value)n.data=value;
  }
  function queue(n){
    const parent=n.parentElement;if(!parent||parent.closest(omit)||!n.data.trim())return;
    const record=observeString(originals.get(n),n.data);originals.set(n,record);
    const match=lookup(record.source);
    if(language==='en'||match!==null){display(n,record,language==='en'?record.source:match);return}
    if(!session){display(n,record,record.source);return}
    // Source names stay searchable in English. Exclude user-composed reflections.
    if(parent.closest('#results .entry strong,#title,#maptip,#guide a[href^="http"],.pr-feedback blockquote')||!/[A-Za-z]/.test(record.source))return;
    const known=cache.get(record.source);if(known!==undefined){display(n,record,known);return}
    pending.add(n);if(!pumping)void pump();
  }
  async function pump(){
    pumping=true;
    while(pending.size){
      const n=pending.values().next().value;pending.delete(n);
      const r=originals.get(n),stamp=revision,translator=session;
      if(!translator||!r||!n.isConnected)continue;
      try{
        const result=cache.get(r.source)??await translator.translate(r.source.trim());
        if(revision!==stamp||originals.get(n)!==r||r.shown!==n.data)continue;
        const value=r.source.replace(r.source.trim(),()=>result.trim());
        cache.set(r.source,value);display(n,r,value);
      }catch{ /* A single untranslatable segment retains its English original. */ }
    }
    pumping=false;
  }
  function localise(el){
    if(el.matches(omit))return;
    const map=attrs.get(el)||{};attrs.set(el,map);
    for(const name of ['aria-label','placeholder']){
      if(!el.hasAttribute(name))continue;
      const r=observeString(map[name],el.getAttribute(name));map[name]=r;
      const value=language==='en'?r.source:lookup(r.source)??r.source;
      r.shown=value;if(el.getAttribute(name)!==value)el.setAttribute(name,value);
    }
  }
  function scan(root){
    if(root.nodeType===Node.TEXT_NODE){queue(root);return}
    if(root.nodeType!==Node.ELEMENT_NODE||root.closest(omit))return;
    localise(root);
    root.querySelectorAll('[aria-label],[placeholder]').forEach(localise);
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode())queue(walker.currentNode)
  }
  function status(index){notice.hidden=language==='en';notice.textContent=language==='en'?'':messages[language][index]}
  async function choose(code){
    const stamp=++revision;
    session?.destroy?.();session=null;pending.clear();cache.clear();
    language=labels[code]?code:'en';document.documentElement.lang=language;
    status(0);scan(document.body);
    if(language==='en'||!window.Translator)return;
    status(1);
    try{
      const opts={sourceLanguage:'en',targetLanguage:language};
      if(await window.Translator.availability(opts)==='unavailable')throw new Error();
      if(stamp!==revision)return;
      const translator=await window.Translator.create(opts);
      if(stamp!==revision){translator.destroy?.();return}
      session=translator;status(2);scan(document.body);
    }catch{if(stamp===revision)status(0)}
  }
  // New guides are translated ahead of catalogue items waiting in the queue.
  const observer=new MutationObserver(changes=>{
    if(language==='en')return;
    const guideChanged=changes.some(x=>x.target.parentElement?.closest('#guide')||x.target.id==='guide');
    const backlog=guideChanged?[...pending]:[];if(guideChanged)pending.clear();
    for(const c of changes){
      if(c.type==='characterData'){if(originals.get(c.target)?.shown!==c.target.data)queue(c.target)}
      else for(const node of c.addedNodes)scan(node)
    }
    for(const node of backlog)if(node.isConnected)pending.add(node);
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  selector.addEventListener('change',()=>choose(selector.value));
})();
