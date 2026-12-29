/* Motor común de los escape rooms. Cada sala llama a Escape.run({...}) con su contenido. */
(function(){
'use strict';
const $=(s,r)=>(r||document).querySelector(s);
const PK='cerrojo-progreso';
const readP=()=>{try{return JSON.parse(localStorage.getItem(PK)||'{}')||{}}catch(e){return {}}};
const writeP=p=>{try{localStorage.setItem(PK,JSON.stringify(p))}catch(e){}};
const fmt=ms=>{const a=Math.abs(ms),m=Math.floor(a/60000),s=Math.floor(a%60000/1000);return m+':'+String(s).padStart(2,'0')};
const norm=v=>String(v).trim().toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ');
const EYE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';

function run(C){
  const K='cerrojo-'+C.id,LIMIT=C.minutes*60000,RK=Object.keys(C.rooms);
  Object.entries(C.theme||{}).forEach(([k,v])=>document.documentElement.style.setProperty('--'+k,v));
  document.body.insertAdjacentHTML('afterbegin',`<div id="app"><header class="bar"><button id="menu" class="ttl" aria-label="Menú de la partida"><span class="t1">${C.short||C.title}</span><span id="room-name" class="t2"></span></button><span id="clock" class="clock" aria-label="Tiempo restante">${C.minutes}:00</span><button id="eye" class="ib" aria-label="Señalar lo que se puede tocar">${EYE}</button><button id="hint" class="ib">Pista</button></header><main class="stage"><div id="scene" class="scene"></div></main><p id="msg" class="msg" aria-live="polite"></p><nav id="rooms" class="rooms" aria-label="Salas"></nav><div id="inv" class="inv" aria-label="Inventario"></div></div><div id="modal" class="modal" hidden><div class="card" role="dialog" aria-modal="true"><button class="x" id="x" aria-label="Cerrar">×</button><div id="mbody"></div></div></div>`);
  const scene=$('#scene'),msg=$('#msg'),inv=$('#inv'),rooms=$('#rooms'),modal=$('#modal'),mbody=$('#mbody'),clock=$('#clock'),roomName=$('#room-name'),card=$('.card');
  rooms.style.gridTemplateColumns=`repeat(${RK.length},minmax(0,1fr))`;
  const fresh=()=>({v:C.version||1,started:false,el:0,room:RK[0],inv:[],sel:null,f:{},n:{},hints:{},done:false,endEl:0,msg:''});
  let S=fresh(),runAt=Date.now(),paused=true,cleanup=null,rv=0;
  const elapsed=()=>S.done?S.endEl:(paused?S.el:S.el+(Date.now()-runAt));
  function save(){S.el=elapsed();runAt=Date.now();try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
  function tick(){const left=LIMIT-elapsed();clock.textContent=(left<0?'+':'')+fmt(left);clock.classList.toggle('late',left<0)}
  const has=id=>S.inv.includes(id);
  const add=id=>{if(!has(id))S.inv.push(id)};
  const drop=id=>{S.inv=S.inv.filter(x=>x!==id);if(S.sel===id)S.sel=null};
  const hintsUsed=()=>Object.values(S.hints).reduce((a,b)=>a+b,0);
  const m=s=>$(s,mbody);

  function render(){
    const R=C.rooms[S.room];
    scene.innerHTML=`<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid meet" role="group" aria-label="${R.name}">${R.draw(S)}</svg>`;
    scene.querySelectorAll('[data-hot]').forEach(g=>{g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',C.names[g.dataset.hot]||g.dataset.hot)});
    roomName.textContent=R.name;
    const u=C.unlocked(S);
    rooms.innerHTML=RK.map(k=>`<button data-room="${k}" ${u[k]?'':'disabled'} class="${S.room===k?'here':''}">${u[k]?C.rooms[k].short:'Cerrada'}</button>`).join('');
    const n=Math.max(6,Math.ceil(S.inv.length/6)*6);let h='';
    for(let i=0;i<n;i++){const id=S.inv[i],it=id&&C.items[id];h+=it?`<button class="slot${S.sel===id?' on':''}" data-it="${id}" aria-pressed="${S.sel===id}" aria-label="${it.n}" title="${it.n}">${it.i}</button>`:'<div class="slot empty"></div>'}
    inv.innerHTML=h;
    msg.textContent=S.msg;
    if(S.sel){const b=document.createElement('button');b.className='mini';b.textContent='Examinar';b.onclick=()=>examine(S.sel);msg.append(' ',b)}
  }
  function say(t){S.msg=t;save();render()}
  function open(html,cls){if(cleanup){cleanup();cleanup=null}mbody.innerHTML=html;modal.className='modal '+(cls||'');modal.hidden=false;$('#x').hidden=false;card.scrollTop=0}
  function close(){modal.hidden=true;if(cleanup){cleanup();cleanup=null}mbody.innerHTML=''}
  function go(r){if(S.room===r)return;S.room=r;S.msg=C.rooms[r].enter(S);save();render();if(C.onEnter&&C.onEnter[r])C.onEnter[r](E)}
  function examine(id){const it=C.items[id];if(C.examine&&C.examine[id])return C.examine[id](E);open(`<h2>${it.n}</h2><p>${it.d||''}</p>`)}

  /* ---------- reusable puzzle widgets ---------- */
  function paper(title,html,cls){open(`<h2>${title}</h2><div class="paper">${html}</div>`,cls)}
  function keypad(o){let code='';const len=o.len||String(o.code).length;
    open(`<h2>${o.title}</h2><p class="sub">${o.sub||len+' cifras.'}</p>${o.extra||''}<div class="kd" id="kd" style="grid-template-columns:repeat(${len},52px)"></div><div class="kp">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="del" class="del">Borrar</button><button data-k="0">0</button><button data-k="ok" class="ok">${o.okLabel||'Abrir'}</button></div><p id="kr" class="sub" aria-live="polite"></p>`,o.cls);
    const paint=()=>{m('#kd').innerHTML=Array.from({length:len},(_,i)=>`<span>${code[i]||''}</span>`).join('')};paint();
    m('.kp').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;
      if(k==='ok'){if(code===String(o.code)){close();o.ok();return}m('#kr').textContent=code.length<len?'Faltan cifras.':(o.wrong||'Código incorrecto.');code=''}
      else if(k==='del')code=code.slice(0,-1);else if(code.length<len)code+=k;paint()};
    if(o.after)o.after()}
  function word(o){
    open(`<h2>${o.title}</h2><p class="sub">${o.sub||''}</p>${o.extra||''}<form id="wf" class="wl"><input id="wi" maxlength="${o.len}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${o.label||'Respuesta'}"><button class="btn">${o.okLabel||'Abrir'}</button></form><p id="wr" class="sub" aria-live="polite"></p>`,o.cls);
    m('#wf').onsubmit=e=>{e.preventDefault();const v=norm(m('#wi').value);if([].concat(o.answer).map(norm).includes(v)){close();o.ok()}else m('#wr').textContent=o.wrong||'No se abre.'};
    if(o.after)o.after()}
  function symbols(o){let seq=[];const L=o.answer.length,get=id=>o.set.find(s=>s.id===id);
    open(`<h2>${o.title}</h2><p class="sub">${o.sub||''}</p><div class="sq" id="sq"></div><div class="sp">${o.set.map(s=>`<button data-y="${s.id}" aria-label="${s.label}">${s.svg}<span>${s.label}</span></button>`).join('')}</div><div class="row c"><button class="btn ghost" id="sd">Borrar</button><button class="btn" id="so">${o.okLabel||'Abrir'}</button></div><p id="sr" class="sub" aria-live="polite"></p>`,o.cls);
    const paint=()=>{m('#sq').innerHTML=Array.from({length:L},(_,i)=>`<span>${seq[i]?get(seq[i]).svg:''}</span>`).join('')};paint();
    m('.sp').onclick=e=>{const b=e.target.closest('[data-y]');if(!b||seq.length>=L)return;seq.push(b.dataset.y);m('#sr').textContent='';paint()};
    m('#sd').onclick=()=>{seq=[];paint()};
    m('#so').onclick=()=>{if(seq.join()===o.answer.join()){close();o.ok();return}m('#sr').textContent=seq.length<L?'Faltan símbolos.':(o.wrong||'No se abre.');seq=[];paint()}}
  /* two players hold both controls at once for 3 seconds */
  function levers(o){const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,held={L:0,R:0},lab=o.labels||['Izquierda','Derecha'];let prog=0,last=performance.now(),on=true;
    const sv=o.svg||'<svg viewBox="0 0 100 180"><rect x="22" y="30" width="56" height="120" rx="8" fill="#3d4b4d"/><rect x="45" y="38" width="10" height="104" rx="5" fill="#141c1e"/><g class="arm"><path d="M50 90V34" stroke="#c9a25a" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="30" r="13" fill="var(--acc)"/></g><circle cx="50" cy="90" r="8" fill="#8d6a30"/></svg>';
    open(`<h2>${o.title}</h2><p class="sub">${o.sub?o.sub+' ':''}${fine?'Haced clic en los dos (o mantened pulsadas A y L a la vez) y aguantad 3 segundos.':'Cada uno pone un dedo en uno. Mantenedlos pulsados a la vez durante 3 segundos.'}</p><div class="lv">${['L','R'].map((s,i)=>`<button class="lever" data-l="${s}" aria-label="${lab[i]}">${sv}<span>${lab[i]}</span></button>`).join('')}</div><div class="bar2"><i id="lp"></i></div>`,o.cls);
    const paint=()=>mbody.querySelectorAll('.lever').forEach(b=>b.classList.toggle('down',!!held[b.dataset.l]));
    mbody.querySelectorAll('.lever').forEach(b=>{const s=b.dataset.l;
      b.addEventListener('pointerdown',e=>{e.preventDefault();if(fine)held[s]=held[s]?0:1;else{held[s]=1;try{b.setPointerCapture(e.pointerId)}catch(_){}}paint()});
      const up=()=>{if(!fine){held[s]=0;paint()}};['pointerup','pointercancel','lostpointercapture'].forEach(t=>b.addEventListener(t,up));
      b.addEventListener('contextmenu',e=>e.preventDefault())});
    const kh=e=>{const s={a:'L',l:'R'}[(e.key||'').toLowerCase()];if(s){held[s]=e.type==='keydown'?1:0;paint()}};
    document.addEventListener('keydown',kh);document.addEventListener('keyup',kh);
    cleanup=()=>{on=false;document.removeEventListener('keydown',kh);document.removeEventListener('keyup',kh)};
    const loop=now=>{if(!on)return;const dt=Math.min(100,now-last);last=now;prog=held.L&&held.R?prog+dt:Math.max(0,prog-dt*2);const lp=m('#lp');if(lp)lp.style.width=Math.min(100,prog/30)+'%';
      if(prog>=3000){close();o.ok();return}requestAnimationFrame(loop)};requestAnimationFrame(loop)}

  /* ---------- hints, menu, ending ---------- */
  function hint(){const o=C.objectives.find(o=>!o[1](S));if(!o)return;const id=o[0],n=S.hints[id]||0;
    open(`<h2>Pistas</h2><p class="sub">Reto de ahora: ${o[2]}.</p><ol class="hl">${o[3].slice(0,n).map(t=>`<li>${t}</li>`).join('')}</ol>${n<3?`<button class="btn" id="hm">${n===2?'Ver la solución':'Ver pista '+(n+1)}</button>`:''}<p class="note">Pistas usadas en total: ${hintsUsed()}</p>`);
    const b=m('#hm');if(b)b.onclick=()=>{S.hints[id]=n+1;save();hint()}}
  function intro(){if(S.started&&!S.done){save();paused=true}const cont=S.started&&!S.done;
    open(`<h2 class="ti">${C.title}</h2><div class="meta"><span>Dificultad: ${C.level}</span><span>${C.duration}</span><span>2 jugadores, 1 móvil</span></div>${C.intro}<ul class="how"><li>Tocad los objetos de cada sala para examinarlos. El ojo de arriba señala lo que se puede tocar.</li><li>Lo que cojáis va al inventario: tocadlo para tenerlo en la mano y luego tocad dónde usarlo. «Examinar» os deja leerlo o verlo de cerca.</li><li>Si os atascáis, pedid una pista. Hay tres por reto; la última es la solución.</li></ul><div class="row">${cont?'<button class="btn" id="cont">Continuar la partida</button><button class="btn ghost" id="new">Empezar de nuevo</button>':'<button class="btn" id="new">Empezar</button>'}<a class="btn ghost" href="../">Todas las salas</a></div>`,'intro');
    $('#x').hidden=true;
    m('#new').onclick=()=>{S=fresh();S.started=true;paused=false;runAt=Date.now();S.msg=C.rooms[RK[0]].enter(S);const p=readP();p[C.id]=Object.assign(p[C.id]||{},{started:Date.now()});writeP(p);save();close();render();tick()};
    const c=m('#cont');if(c)c.onclick=()=>{paused=false;runAt=Date.now();close();render()}}
  function win(){S.endEl=elapsed();S.done=true;S.sel=null;S.msg=C.doneMsg||'¡Habéis escapado!';save();
    const p=readP(),r=p[C.id]||{};r.done=true;r.last=S.endEl;r.hints=hintsUsed();if(!r.best||S.endEl<r.best){r.best=S.endEl;r.bestHints=r.hints}p[C.id]=r;writeP(p);render();ending()}
  function ending(){const late=S.endEl>LIMIT;
    open(`${C.ending(S)}<div class="stats"><div><b>${fmt(S.endEl)}</b><span>${late?'tiempo (fuera de plazo)':'tiempo'}</span></div><div><b>${hintsUsed()}</b><span>pistas</span></div></div><div class="row"><button class="btn" id="again">Jugar otra vez</button><a class="btn ghost" href="../">Todas las salas</a></div>`,'endm');
    m('#again').onclick=()=>{S=fresh();paused=true;save();close();render();tick();intro()}}

  const E={get S(){return S},say,add,drop,has,open,close,go,save,render,win,m,fmt,norm,paper,keypad,word,symbols,levers,examine,onClose:fn=>{cleanup=fn}};

  /* ---------- events ---------- */
  scene.addEventListener('click',e=>{const g=e.target.closest('[data-hot]');if(g&&S.started&&!S.done)C.act(g.dataset.hot,E,S.sel)});
  scene.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest('[data-hot]');if(g&&S.started&&!S.done){e.preventDefault();C.act(g.dataset.hot,E,S.sel)}});
  inv.addEventListener('click',e=>{const b=e.target.closest('[data-it]');if(!b)return;const id=b.dataset.it,it=C.items[id];
    const g=it.g||'o',art={a:'la ',o:'el ',as:'las ',os:'los '}[g];
    if(S.sel===id){S.sel=null;say('Guardáis '+art+it.n.toLowerCase()+'.')}
    else{S.sel=id;say(`En la mano: ${it.n.toLowerCase()}. Tocad algo de la sala para usarl${g}, o examinadl${g}.`)}});
  rooms.addEventListener('click',e=>{const b=e.target.closest('[data-room]');if(b&&!b.disabled)go(b.dataset.room)});
  $('#x').onclick=close;
  modal.addEventListener('click',e=>{if(e.target===modal&&!modal.classList.contains('intro'))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden&&!modal.classList.contains('intro'))close()});
  $('#hint').onclick=()=>{if(S.started&&!S.done)hint()};
  $('#menu').onclick=()=>{if(S.done)ending();else intro()};
  $('#eye').onclick=()=>{scene.classList.add('reveal');clearTimeout(rv);rv=setTimeout(()=>scene.classList.remove('reveal'),1800)};
  document.addEventListener('visibilitychange',()=>{if(!S.started||S.done)return;if(document.hidden){save();paused=true}else if(modal.hidden||!modal.classList.contains('intro')){paused=false;runAt=Date.now()}});
  setInterval(tick,1000);

  function start(data){try{const d=data&&data.S?data.S:JSON.parse(localStorage.getItem(K)||'null');if(d&&d.v===(C.version||1))S=Object.assign(fresh(),d)}catch(e){}
    if(C.onLoad)C.onLoad(E);render();tick();if(S.done)ending();else intro()}
  const hot=window.claude&&window.claude.hot;
  if(hot&&hot.snapshot)hot.snapshot(()=>({S:Object.assign({},S,{el:elapsed()})}));
  if(hot&&hot.ready)hot.ready(start);else start((hot&&hot.data)||{});
  return E;
}
window.Escape={run,fmt,norm};
})();
