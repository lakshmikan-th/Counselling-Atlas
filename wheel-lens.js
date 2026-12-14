(() => {
  const radians = Math.PI / 180;
  const delta = (a,b) => ((a-b+540)%360)-180;
  const xy = (angle,r) => [Math.cos(angle*radians)*r,Math.sin(angle*radians)*r].join(' ');
  let wheel, leaves=[], centre=null, selection=null, raf=0, pending=null, touchSelection='';
  function attach(svg){
    reset();
    if(wheel!==svg){
      wheel=svg;
      wheel.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')schedule(e)});
      wheel.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')reset()});
      wheel.addEventListener('focusin',e=>{
        const item=leaves.find(x=>x.node===e.target);
        if(!e.target.matches(':focus-visible'))return;
        if(item){centre=item.angle;paint(item.angle)}else if(e.target.matches('.branch')){showBranch(e.target)}
      });
      wheel.addEventListener('focusout',reset);
      wheel.addEventListener('click',e=>{
        if(!e.detail)return;
        if(e.target.closest('.branch:not(.leaf)'))return;
        const p=locate(e);
        if(!p)return;
        const candidate=paintAt(p);
        if(!candidate)return;
        e.stopPropagation();e.preventDefault();
        if(e.pointerType==='touch'&&touchSelection!==candidate.node.dataset.route){
          touchSelection=candidate.node.dataset.route;return;
        }
        go(candidate.node.dataset.route);
      },true);
    }
    leaves=[...svg.querySelectorAll('.leaf')].map(node=>{
      const [path,dot,label]=node.children.length===4?[...node.children].slice(1):[...node.children];
      const text=label.querySelector('text'),hit=label.querySelector('rect');
      return {node,path,dot,label,text,hit,angle:+node.dataset.angle,root:+node.dataset.root,
        baseSize:+text.getAttribute('font-size'),original:[path.getAttribute('d'),dot.getAttribute('transform'),label.getAttribute('transform'),text.getAttribute('text-anchor'),hit.getAttribute('x')]};
    });
  }
  function locate(e){
    const matrix=wheel.getScreenCTM();if(!matrix)return null;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    return {angle:Math.atan2(p.y,p.x)/radians,r:Math.hypot(p.x,p.y)};
  }
  function schedule(e){
    const branch=e.target.closest('.branch:not(.leaf)');
    if(branch){showBranch(branch);return}
    pending=locate(e);
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(pending)paintAt(pending)});
  }
  function paintAt(p){
    if(p.r<192||p.r>445){reset();return null}
    if(centre===null)centre=p.angle;
    // Keep the cluster steady while the pointer crosses the expanded labels.
    const drift=delta(p.angle,centre);
    centre+=Math.sign(drift)*Math.max(0,Math.abs(drift)-8);
    centre=delta(centre,0);
    return paint(p.angle);
  }
  function paint(angle){
    let nearest=null,best=Infinity;
    for(const x of leaves){
      const offset=delta(x.angle,centre),distance=Math.abs(offset);
      const spread=1+3.8*Math.exp(-distance/11),a=centre+offset*spread;
      x.shown=a;
      const separation=Math.abs(delta(angle,a));
      if(separation<best){best=separation;nearest=x}
    }
    // Leave real gaps between families clickable as empty space.
    if(best>Math.max(5,360/leaves.length*.9))nearest=null;
    for(const x of leaves){
      const active=x===nearest,distance=Math.abs(delta(x.angle,centre));
      if(distance>88&&!x.adjusted)continue;
      if(distance>88){restore(x);continue}
      x.adjusted=true;
      const a=x.shown,left=Math.cos(a*radians)<0,weight=Math.exp(-distance/9);
      const size=active?Math.max(x.baseSize,22):x.baseSize+(18-x.baseSize)*weight;
      const radius=241-24*weight;
      x.path.setAttribute('d','M '+xy(x.root,154)+' C '+xy(x.root,185)+' '+xy(a,193)+' '+xy(a,radius));
      x.dot.setAttribute('transform','translate('+xy(a,radius)+')');
      x.label.setAttribute('transform','translate('+xy(a,radius+7)+') rotate('+(left?a+180:a)+')');
      x.text.setAttribute('text-anchor',left?'end':'start');x.text.setAttribute('font-size',size.toFixed(1));
      x.hit.setAttribute('x',left?-196:0);x.node.classList.toggle('under-pointer',active);
    }
    if(nearest!==selection){
      selection=nearest;
      renderHub(nearest?.node);
    }
    return nearest;
  }
  function showBranch(node){
    if(selection===node)return;
    reset();selection=node;node.classList.add('under-pointer');renderHub(node);
  }
  function renderHub(node){
    const hub=wheel.querySelector('#lensLabel');
    hub.replaceChildren();
    wheel.querySelector('#wheelHub').style.visibility=node?'hidden':'';
    if(!node)return;
    const ns='http://www.w3.org/2000/svg';
    function element(tag,attrs,content){
      const el=document.createElementNS(ns,tag);
      for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
      if(content)el.textContent=content;
      hub.append(el);return el;
    }
    const family=families[Number(node.dataset.f)],colour=colours()[Number(node.dataset.f)];
    const name=node.getAttribute('aria-label').replace(/ family$/,'');
    const caption=node.dataset.route.startsWith('family-')?'Technique family':family;
    const words=name.split(/\s+/),lines=[''];
    for(const word of words){
      const last=lines.length-1;
      if(lines[last]&&(lines[last]+' '+word).length>14)lines.push(word);
      else lines[last]+=(lines[last]?' ':'')+word;
    }
    const size=Math.min(30,224/Math.max(...lines.map(s=>s.length)));
    const leading=size*1.06,height=leading*lines.length+42,first=-height/2+size+9;
    element('rect',{x:-78,y:-height/2,width:156,height,rx:19,fill:'var(--panel)',stroke:colour,'stroke-opacity':.65});
    lines.forEach((line,i)=>element('text',{'text-anchor':'middle',y:first+i*leading,'font-family':'system-ui,sans-serif','font-size':size,'font-weight':750,fill:'var(--svgink)'},line));
    element('text',{'text-anchor':'middle',y:height/2-11,'font-size':13,'font-weight':600,fill:colour},caption);
  }
  function restore(x){
    const [d,dot,label,anchor,hit]=x.original;
    x.path.setAttribute('d',d);x.dot.setAttribute('transform',dot);x.label.setAttribute('transform',label);
    x.text.setAttribute('text-anchor',anchor);x.text.setAttribute('font-size',x.baseSize);x.hit.setAttribute('x',hit);x.node.classList.remove('under-pointer');x.adjusted=false;
  }
  function reset(){
    selection?.classList?.remove('under-pointer');
    cancelAnimationFrame(raf);raf=0;pending=null;centre=null;selection=null;touchSelection='';
    leaves.forEach(x=>{if(x.adjusted)restore(x)});
    wheel?.querySelector('#lensLabel')?.replaceChildren();const hub=wheel?.querySelector('#wheelHub');if(hub)hub.style.visibility='';
  }
  window.wheelLens={attach,reset};
})();
