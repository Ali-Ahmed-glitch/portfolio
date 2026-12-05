(()=>{
  const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const photo=$('.radar');
  photo.replaceChildren();
  const image=document.createElement('img');image.className='portrait';image.src='portrait.webp';image.alt='Ali Ahmed portrait';photo.append(image);
  const scan=document.createElement('i');scan.className='portrait-scan';photo.append(scan);
  $('.identity-top').children[0].textContent='IDENTITY // ALI';$('.identity-bottom').children[0].textContent='PORTRAIT / VERIFIED';
  const replay=document.createElement('button');replay.className='replay';replay.textContent='REPLAY INTRO';replay.type='button';replay.setAttribute('aria-label','Replay portfolio construction animation');$('.online').append(replay);const mobileReplay=replay.cloneNode(true);mobileReplay.classList.add('mobile-replay');$('header nav').append(mobileReplay);
  const progress=document.createElement('div');progress.className='scroll-progress';$('header').append(progress);
  function pageProgress(){const h=document.documentElement.scrollHeight-innerHeight;progress.style.width=(h>0?scrollY/h*100:0)+'%'}addEventListener('scroll',pageProgress,{passive:true});pageProgress();
  if(reduced){root.classList.add('assembled');replay.hidden=true;return}
  const canvas=document.createElement('canvas');canvas.className='assembly-overlay';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);const ctx=canvas.getContext('2d');
  const status=document.createElement('div');status.className='build-status';status.setAttribute('aria-hidden','true');status.innerHTML='<b></b> <span>INITIALIZING</span> <small>UI CONSTRUCTION ENGINE</small>';document.body.append(status);
  let vw=innerWidth,vh=innerHeight,dpr=1;function size(){vw=innerWidth;vh=innerHeight;dpr=Math.min(devicePixelRatio||1,2);canvas.width=vw*dpr;canvas.height=vh*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}size();addEventListener('resize',size);
  const colors=['#5dd6ff','#ffd276','#b7ffca','#e1a4ff','#ff918c','#8bafff'];
  const agents=Array.from({length:8},(_,i)=>({x:vw/2,y:vh/2,homeX:vw*(.2+.6*Math.random()),homeY:vh*(.2+.6*Math.random()),color:colors[i%colors.length],phase:i*.9}));
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>1-Math.pow(1-clamp(t),3),lerp=(a,b,t)=>a+(b-a)*t;
  const active=new Map(),done=new Set(),queued=new Map();let startTime=performance.now(),booting=true,lastStatus=0,queueEnd=0;
  function pending(el){el.classList.add('assembly-item','assembly-pending');el.classList.remove('assembly-running');el.style.clipPath='';el.dataset.assemblyPhase='pending';el.dataset.assemblyProgress='0'}
  function finish(el){el.classList.remove('assembly-pending','assembly-running');el.style.clipPath='';el.dataset.assemblyPhase='complete';el.dataset.assemblyProgress='1';done.add(el);active.delete(el);queued.delete(el)}
  function visible(r){return r.width>0&&r.height>0&&r.bottom>0&&r.top<vh&&r.right>0&&r.left<vw}
  function schedule(el,at,opts={}){if(!el||done.has(el)||active.has(el)||queued.has(el))return;queued.set(el,{at,opts})}
  function dispatch(now){if(booting)return;const assigned=new Set();for(const job of active.values()){assigned.add(job.slot);assigned.add(job.other)}for(const [el,job] of queued){if(job.at>now)continue;const rect=el.getBoundingClientRect();if(!rect.width||!rect.height){finish(el);continue}if(!visible(rect))continue;const free=agents.map((_,i)=>i).filter(i=>!assigned.has(i));if(free.length<2)break;const target=elementBounds(el);free.sort((i,j)=>Math.hypot(agents[i].x-target.left,agents[i].y-target.top)-Math.hypot(agents[j].x-target.left,agents[j].y-target.top));const slot=free[0],other=free[1],a=agents[slot],b=agents[other];assigned.add(slot);assigned.add(other);const kind=job.opts.kind||(rect.height>100?'panel':rect.height>42?'paragraph':'text');const duration=job.opts.duration||(kind==='panel'?737:kind==='paragraph'?646:547);active.set(el,{time:now,duration,kind,slot,other,fromX:a.x,fromY:a.y,anchorX:b.x,anchorY:b.y});queued.delete(el);el.dataset.assemblyPhase='approach';status.classList.remove('finished');status.querySelector('span').textContent='ACQUIRING COMPONENT';lastStatus=now}}
  const intro=[['header .brand',100,'text'],['header nav',280,'text'],['header .online',460,'text'],['header #menu',460,'text'],['.hero .eyebrow',630,'text'],['.hero-word',860,'panel'],['.hero .hello',1480,'text'],['.hero h1',1690,'panel'],['.hero .intro',2090,'paragraph'],['.hero .actions .primary',2530,'text'],['.hero .actions .ghost',2730,'text'],['.identity',1900,'panel'],['.telemetry',3030,'text'],['.scroll-hint',3350,'text']].map(([s,d,k])=>({el:$(s),delay:d,kind:k})).filter(x=>x.el);
  const selectors=['.section-tag','.section h2','.section-intro','.about-copy p','.about-copy blockquote','.facts>div','.project-visual','.project-info .tag','.project-info h3','.project-info p','.chips','.details','.all-repos','.filters','.skill>span','.skill h3','.skill p','.cert .tag','.cert h3','.cert p','.badge','.contact p','.contact .btn','.contact small'];
  const scrollItems=[...new Set($$(selectors.map(s=>'main section:not(.hero) '+s.replace(/^\.section /,'').replace(/^\.section\b/,'')).join(',')))];
  // Explicit section selectors above avoid nesting the entire section inside a visual mask.
  const entries=[...new Set([...scrollItems,...$$('main section:not(.hero) h2, main section:not(.hero) .section-tag, main section:not(.hero) .section-intro, .contact > p, .contact > .btn, .contact > small')])];
  entries.splice(0,entries.length,...entries.filter(el=>!el.closest('.collection-body')),...document.querySelectorAll('.collection-summary'));
  entries.forEach(pending);
  const observer=new IntersectionObserver(changes=>{const entering=changes.filter(c=>c.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left);if(!entering.length)return;let at=Math.max(queueEnd,performance.now());for(const c of entering){observer.unobserve(c.target);schedule(c.target,at);at+=88}queueEnd=at},{rootMargin:'0px 0px -5% 0px',threshold:.12});entries.forEach(x=>observer.observe(x));
  function start(){booting=true;startTime=performance.now();status.classList.remove('finished');status.querySelector('span').textContent='INITIALIZING';root.classList.remove('assembled');for(const el of [...active.keys()])finish(el);intro.forEach(x=>{done.delete(x.el);queued.delete(x.el);pending(x.el)});for(const a of agents){a.x=vw/2;a.y=vh/2}}
  function replayIntro(){scrollTo({top:0,behavior:'instant'});$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');start()}replay.addEventListener('click',replayIntro);mobileReplay.addEventListener('click',replayIntro);
  function elementBounds(el){const base=el.getBoundingClientRect();if(el.matches('h1,h2,h3,p,.section-tag,.tag,.eyebrow,.hello,.hero-word,blockquote')){const range=document.createRange();range.selectNodeContents(el);const text=range.getBoundingClientRect();if(text.width>1&&text.height>1){const right=Math.min(base.right,Math.max(base.left+1,text.right+2));return {left:base.left,top:base.top,right,bottom:base.bottom,width:right-base.left,height:base.height}}}return base}
  function cursor(a,x,y,alpha=1){ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.fillStyle=a.color;ctx.strokeStyle='#101015';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(2,13);ctx.lineTo(5,9);ctx.lineTo(10,12);ctx.lineTo(11,10);ctx.lineTo(7,6);ctx.lineTo(13,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
  function plus(x,y,color,alpha=.8){ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x+4,y);ctx.moveTo(x,y-4);ctx.lineTo(x,y+4);ctx.stroke();ctx.restore()}
  function box(x,y,w,h,phase,kind){if(w<0||h<0)return;ctx.save();const fade=phase>.82?1-ease((phase-.82)/.18):1;ctx.globalAlpha=fade;ctx.strokeStyle='#59ceff';ctx.lineWidth=1;ctx.fillStyle=kind==='panel'?'rgba(151,190,206,.15)':'rgba(70,155,199,.07)';ctx.fillRect(x,y,w,h);ctx.strokeRect(x+.5,y+.5,w,h);ctx.fillStyle='#b8eeff';for(const [cx,cy] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]])ctx.fillRect(cx-2,cy-2,4,4);if(w>48&&h>9){const label=Math.round(w)+' × '+Math.round(h);ctx.font='8px monospace';const tw=ctx.measureText(label).width;const bx=x+w/2-tw/2-4,by=y+h+4;ctx.fillStyle='#148bc7';ctx.fillRect(bx,by,tw+8,12);ctx.fillStyle='#e3f7ff';ctx.fillText(label,bx+4,by+9)}ctx.restore()}
  function clickRing(x,y,t,color){ctx.save();ctx.globalAlpha=1-t;ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,4+t*10,0,Math.PI*2);ctx.stroke();ctx.restore()}
  function frame(now){ctx.clearRect(0,0,vw,vh);const used=new Set();if(booting){const p=clamp((now-startTime)/493);for(const a of agents){const r=lerp(5,Math.min(vw,vh)*.38,ease(p));a.x=vw/2+Math.cos(a.phase+p*4)*r;a.y=vh/2+Math.sin(a.phase+p*4)*r*.65;if(p>.58)plus(a.x,a.y,a.color);else cursor(a,a.x,a.y)}ctx.fillStyle='#28262c';ctx.fillRect(vw/2-9,vh/2-9,18,18);ctx.fillStyle='#aaa';ctx.font='9px monospace';ctx.fillText('AA',vw/2-5,vh/2+3);if(p===1){booting=false;root.classList.add('assembled');for(const {el,delay,kind} of intro)schedule(el,now+Math.round(delay*0.547445),{kind,duration:el.classList.contains('identity')?931:el.classList.contains('hero-word')?794:undefined})}}
  dispatch(now);
  for(const [el,m] of active){const p=clamp((now-m.time)/m.duration);const r=elementBounds(el);if(p>=1){finish(el);continue}if(!visible(r)){active.delete(el);pending(el);schedule(el,now,{kind:m.kind,duration:m.duration});continue}const pad=3,x=r.left-pad,y=r.top-pad,fullW=r.width+pad*2,fullH=r.height+pad*2;const a=agents[m.slot],b=agents[m.other];used.add(m.slot);used.add(m.other);
    if(p<.22){const t=ease(p/.22);a.x=lerp(m.fromX,x,t);a.y=lerp(m.fromY,y,t);b.x=lerp(m.anchorX,x-9,t);b.y=lerp(m.anchorY,y-9,t);cursor(a,a.x,a.y);cursor(b,b.x,b.y,.8);continue}
    if(p<.30){el.dataset.assemblyPhase='grab';a.x=x;a.y=y;b.x=x-9;b.y=y-9;box(x,y,4,4,p,m.kind);clickRing(x,y,(p-.22)/.08,a.color);cursor(a,a.x,a.y);cursor(b,b.x,b.y,.8);continue}
    // A single drag rectangle drives BOTH the drawn selection and the actual DOM clip.
    const t=clamp((p-.30)/.55),drag=ease(t);let dx=drag,dy=drag;
    if(m.kind==='text'){dy=ease(clamp(t/.24));dx=drag}else if(m.kind==='paragraph'){dx=ease(clamp(t/.38));dy=drag}
    const w=Math.max(1,fullW*dx),h=Math.max(1,fullH*dy),right=x+w,bottom=y+h;
    a.x=right;a.y=bottom;b.x=x;b.y=y;el.dataset.assemblyPhase=p<.85?'drag':'release';el.dataset.assemblyProgress=String(drag);
    const base=el.getBoundingClientRect();const clipRight=Math.max(0,base.right-right),clipBottom=Math.max(0,base.bottom-bottom);
    el.style.clipPath=`inset(0px ${clipRight.toFixed(2)}px ${clipBottom.toFixed(2)}px 0px)`;
    el.classList.remove('assembly-pending');el.classList.add('assembly-running');
    box(x,y,w,h,p,m.kind);cursor(b,b.x,b.y,.82);cursor(a,a.x,a.y);
    if(p>=.85){el.style.clipPath='';clickRing(a.x,a.y,(p-.85)/.15,a.color)}
    status.querySelector('span').textContent=p<.85?'DRAGGING / RENDERING':'COMPONENT LOCKED';
  }
  if(!booting){for(let i=0;i<agents.length;i++){if(used.has(i))continue;const a=agents[i];if(active.size){cursor(a,a.x,a.y,.23)}else{const tx=a.homeX+Math.sin(now*.00043+a.phase)*65,ty=a.homeY+Math.cos(now*.00051+a.phase)*45;a.x=lerp(a.x,tx,.027);a.y=lerp(a.y,ty,.027);if(now-lastStatus<1800)plus(a.x,a.y,a.color,.5)}}if(active.size===0&&now-lastStatus>650)status.classList.add('finished')}
  requestAnimationFrame(frame)};
  start();requestAnimationFrame(frame);
})();
