/* Core: state, registry, components, navigation. Pages live in pages-*.js */
const XI='<svg viewBox="0 0 24 24" width="16" height="16" style="display:block"><path d="M5 5L19 19M19 5L5 19" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" fill="none"/></svg>';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ic=n=>{const c=IC[n];return c?`<i class="mdi">${String.fromCodePoint(parseInt(c,16))}</i>`:`<i class="mdi">?</i>`};
const TONES={lime:'#D4FF33',lilac:'#B77BFF',pink:'#F45B9A',sky:'#7CC4FA',amber:'#FF9F43'};

/* ───── state ───── */
const S={
  page:'home',hist:[],modal:null,toast2:null,saver:null,kbd:null,
  accent:"#D4FF33",scale:0,
  pstate:'done',          // print tab: idle | printing | paused | done
  pct:82,min:33,noz:2,fnoz:2,step:1,fileTab:'Local',
  tg:{led:false,autorefill:true,diffcolor:false,wifi:true,lan:false,updnotif:true,keepfluid:true,ontop:true,
      mto:false,vib:false,hbl:false,mvc:false,sverprint:true,nightdur:false,adv:false,root:false},
  val:{bright:100,speed:100,fan:0,flow:100,hue:206,nbright:25,saverAfter:'5 min',screenOff:'15 min',saver:'ToyBro BD'},
  night:'Off',tz:'Asia/Dhaka',lang:'English',style:'fluid',icons:'Solid Flow',alarm:'Off',
  tzInput:'',
};
const NOZ=['Nozzle 1','Nozzle 2','Nozzle 3','Nozzle 4'];
const FIL=[{c:'#F7F7F5',t:'PLA',st:'At head',tmp:31},{c:'#18181b',t:'PLA',st:'At head',tmp:31},{c:'#E91E63',t:'PLA',st:'Loaded',tmp:31},{c:'#FFEB3B',t:'PLA',st:'At head',tmp:32}];

/* ───── registry ───── */
const P={}, ORDER=[];
function def(id,group,title,fn,o={}){P[id]={id,group,title,fn,tab:o.tab||'settings',up:o.up,x:o.x!==false,...o};ORDER.push(id)}

/* ───── components ───── */
const spool=(c,s=26)=>`<svg width="${s}" height="${s}" viewBox="0 0 26 26"><circle cx="13" cy="13" r="12" fill="${c}" stroke="#111113" stroke-width="1.5"/><circle cx="13" cy="13" r="8" fill="none" stroke="#11111355" stroke-width="2"/><circle cx="13" cy="13" r="3.5" fill="#111113"/></svg>`;
function hd(title,o={}){
  const t=o.accent?`${title} <span class="acc" style="color:var(--${o.color||'primary'})">${o.accent}</span>`:title;
  return `<div class="hd"><div class="disp">${t}</div><div class="r">${o.right||''}${o.x?`<button class="xbtn sq" data-back>${XI}</button>`:''}</div></div>`;
}
const glabel=t=>`<div class="glabel">${t}</div>`;
const tg=(k)=>`<span class="tg ${S.tg[k]?'on':''}"></span>`;
function row(o){
  const ico=o.i?`<div class="ico tone-${o.t||'paper'}">${ic(o.i)}</div>`:'';
  let rt=o.r||'';
  if(o.tg)rt=tg(o.tg); if(o.chk!==undefined)rt=`<span class="chk ${o.chk?'on':''}">${o.chk?ic('check'):''}</span>`;
  if(o.go&&!o.tg&&o.chev!==false)rt+=`<i class="mdi chev">${String.fromCodePoint(0xF0142)}</i>`;
  const at=(o.go?`data-go="${o.go}"`:'')+(o.tg?` data-tg="${o.tg}"`:'')+(o.toast?` data-toast="${o.toast}"`:'')+(o.act?` data-act="${o.act}"`:'')+(o.modal?` data-modal="${o.modal}"`:'');
  return `<div class="row sq ${o.danger?'danger':''} ${o.i?'':'noico'}" ${at}>${ico}<div class="t"><b>${o.l}</b>${o.s?`<small>${o.s}</small>`:''}</div><div class="rt">${rt}</div></div>`;
}
const list=rows=>`<div class="list">${rows.join('')}</div>`;
const sel=(v)=>`<span class="sel">${v}${ic('menu-down')}</span>`;
function sld(label,k,max,unit='%',ic_){
  const v=S.val[k],p=v/max*100;
  return `<div class="sld"><div class="top"><span>${ic_?ic(ic_)+' ':''}${label}</span><b id="v-${k}">${v}${unit}</b></div><div class="track" data-sl="${k}" data-max="${max}" data-unit="${unit}"><div class="fill" style="width:${p}%"></div><div class="knob" style="left:${p}%"></div></div></div>`;
}
const btn=(l,tone,o={})=>`<button class="bt sq ${tone?'tone-'+tone:''} ${o.dis?'dis':''}" ${o.go?`data-go="${o.go}"`:''} ${o.toast?`data-toast="${o.toast}"`:''} ${o.act?`data-act="${o.act}"`:''} ${o.modal?`data-modal="${o.modal}"`:''} ${o.back?'data-back':''}>${o.i?ic(o.i):''}<span>${l}</span></button>`;
const bar2=(...b)=>`<div class="bar2" style="margin-top:auto">${b.join('')}</div>`;
const note=t=>`<div class="note">${t}</div>`;
const tabsRow=(items,on,attr)=>`<div class="tabs">${items.map((t,i)=>`<div class="tab sq ${i===on?'on':''}" ${attr}="${i}">${t}</div>`).join('')}</div>`;
const nzTemp=(l,a,t,k)=>`<div class="card tt ${k}"><span class="lbl">${l}</span><span class="num">${a}°<small>/ ${t}°</small></span></div>`;
function dlg(o){ // modal dialog
  return `<div class="bubble" data-scrim><div class="dlg">
   <div style="display:flex;gap:10px;align-items:center">${o.i?`<div class="ic tone-${o.t||'amber'}">${ic(o.i)}</div>`:''}<h3>${o.title}</h3></div>
   ${o.body?`<p>${o.body}</p>`:''}${o.html||''}
   <div class="bar2">${(o.btns||[]).map(b=>`<button class="bt sq ${b.tone?'tone-'+b.tone:''}" ${b.go?`data-go="${b.go}"`:''} ${b.toast?`data-toast="${b.toast}"`:''} data-close>${b.l}</button>`).join('')}</div></div></div>`;
}

/* ───── navigation ───── */
const TABS=[['home','home-variant','Home'],['print','printer-3d-nozzle','Print'],['move','arrow-all','Move'],['files','folder','Files'],['settings','tune-variant','Settings']];
function go(id,o={}){
  if(!P[id])return;
  if(o.reset){S.hist=[]}else if(S.page!==id&&!o.noPush)S.hist.push(S.page);
  S.page=id;S.modal=null;S.kbd=null;render(o.scrollTop===false?false:true);
}
function back(){
  const p=P[S.page];
  let to=p&&p.up?p.up:S.hist.pop();
  if(!to)to='home';
  if(p&&p.up)S.hist=S.hist.filter(h=>h!==to);
  S.page=to;S.modal=null;S.kbd=null;render();
}
function dock(){
  const N=TABS.length,it=(320-16-8)/N,cur=TABS.findIndex(t=>t[0]===P[S.page].tab);
  const lock=P[S.page].locked;
  return `<div class="dock ${lock?'locked':''}" id="dock"><div class="blob" id="blob" style="height:${it-4}px;top:${4+Math.max(cur,0)*it+2}px"></div>${TABS.map((t,i)=>`<button class="${i===cur?'on':''}" data-tab="${t[0]}">${ic(t[1])}<small>${t[2]}</small></button>`).join('')}<span class="lockbadge mdi">${String.fromCodePoint(parseInt(IC.lock,16))}</span></div>`;
}
let lastTab=-1;
function render(top=true){
  const p=P[S.page];
  const old=$('#view'),st=old&&!top?old.scrollTop:0;
  const cur=TABS.findIndex(t=>t[0]===p.tab);
  document.documentElement.style.setProperty('--primary',S.accent);
  let html=dock()+`<div class="view ${p.noDock?'full':''}" id="view">${p.fn()}</div>`;
  if(S.modal)html+=S.modal;
  if(S.kbd)html+=S.kbd;
  if(S.toast2)html+=S.toast2;
  if(S.saver)html+=S.saver;
  screen.innerHTML=html;
  if(!top)$('#view').scrollTop=st;
  if(p.noDock){$('#dock').style.display='none'}
  if(cur!==lastTab){const b=$('#blob');if(b&&lastTab>=0){b.classList.add('stretch');setTimeout(()=>b.classList.remove('stretch'),400)}lastTab=cur}
  buildIndex();note_();
  if(p.after)p.after();
}
const screen=document.getElementById('screen');
function toast(t){screen.querySelectorAll('.toast').forEach(e=>e.remove());const e=document.createElement('div');e.className='toast num';e.textContent=t;screen.appendChild(e);setTimeout(()=>e.remove(),2300)}
function burst(x,y,c){const e=document.createElement('div');e.className='burst';e.style.left=x+'px';e.style.top=y+'px';let p='';for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=i%2?36:50,w=.12,f=(r2,an)=>`${50+Math.cos(an)*r2},${50+Math.sin(an)*r2}`;p+=`<polygon points="${f(8,a-w)} ${f(r,a)} ${f(8,a+w)}" fill="${c}"/>`}e.innerHTML=`<svg viewBox="0 0 100 100" width="110" height="110">${p}</svg>`;screen.appendChild(e);setTimeout(()=>e.remove(),520)}
const pt=ev=>{const r=screen.getBoundingClientRect(),k=r.width/480;return[(ev.clientX-r.left)/k,(ev.clientY-r.top)/k]};
function setModal(name){S.modal=MODALS[name]?MODALS[name]():null;render(false)}
const MODALS={};

/* ───── events ───── */
screen.addEventListener('pointerup',e=>{const q=e.target.closest('.sq');if(q){q.classList.remove('jelly');void q.offsetWidth;q.classList.add('jelly')}});
screen.addEventListener('click',e=>{
  const T=e.target;let el;
  if(T.closest('.dlg')&&!T.closest('[data-close],[data-go],[data-act],[data-toast],[data-modal],[data-set]')){return}
  if((el=T.closest('[data-key]'))){kbdKey(el.dataset.key);return}
  if((el=T.closest('[data-tab]'))){
    if(P[S.page].locked){const d=$('#dock');d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake');toast('LOCKED DURING CALIBRATION');return}
    go(el.dataset.tab,{reset:true});return}
  if((el=T.closest('[data-close]'))){const g=el.dataset.go,t=el.dataset.toast;S.modal=null;if(g){go(g)}else{render(false);if(t)toast(t)}return}
  if(T.closest('[data-scrim]')&&!T.closest('.dlg')){S.modal=null;render(false);return}
  if(T.closest('[data-back]')){back();return}
  if((el=T.closest('[data-modal]'))){setModal(el.dataset.modal);return}
  if((el=T.closest('[data-go]'))){go(el.dataset.go);return}
  if((el=T.closest('[data-tg]'))){const k=el.dataset.tg;S.tg[k]=!S.tg[k];render(false);return}
  if((el=T.closest('[data-set]'))){const[k,v]=el.dataset.set.split('=');applySet(k,v);render(false);return}
  if((el=T.closest('[data-act]'))){ACT[el.dataset.act]&&ACT[el.dataset.act](el,e);return}
  if((el=T.closest('[data-toast]'))){toast(el.dataset.toast);return}
});
function applySet(k,v){
  const m={noz:()=>S.noz=+v,fnoz:()=>S.fnoz=+v,step:()=>S.step=+v,tz:()=>S.tz=v.replace(/~/g,'/'),lang:()=>S.lang=v,night:()=>S.night=v,style:()=>S.style=v,icons:()=>S.icons=v.replace(/_/g,' '),alarm:()=>S.alarm=v.replace(/_/g,' '),
    accent:()=>S.accent=v,saver:()=>S.val.saver=v.replace(/_/g,' '),saverAfter:()=>S.val.saverAfter=v.replace(/_/g,' '),screenOff:()=>S.val.screenOff=v.replace(/_/g,' '),fileTab:()=>S.fileTab=v,pstate:()=>S.pstate=v};
  (m[k]||(()=>S.val[k]=v))();
}
const ACT={};
/* sliders */
let drag=null;
screen.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-sl]');if(t){drag=t;mv(e)}});
screen.addEventListener('pointermove',e=>{if(drag)mv(e)});
addEventListener('pointerup',()=>drag=null);
function mv(e){const r=drag.getBoundingClientRect(),p=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),k=drag.dataset.sl,m=+drag.dataset.max;S.val[k]=Math.round(p*m);drag.querySelector('.fill').style.width=p*100+'%';drag.querySelector('.knob').style.left=p*100+'%';const v=$('#v-'+k);if(v)v.textContent=S.val[k]+drag.dataset.unit;if(k==='hue'){const h=S.val.hue;const c=`hsl(${h} 100% 60%)`;const pv=$('#huepv');if(pv)pv.style.background=c}}

/* on-screen keyboard (shared) */
const KROWS=[['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l'],['⇧','z','x','c','v','b','n','m','⌫'],['/','_','-',' ','.','Done']];
function kbdHtml(){
  const rows=KROWS.map((r,ri)=>`<div class="kr">${r.map(k=>{const c=k==='⇧'||k==='⌫'?'w':k===' '?'sp':k==='Done'?'ok':'';return `<button class="${c}" data-key="${k===' '?'space':k}">${k===' '?'space':k==='⌫'?ic('backspace-outline'):k}</button>`}).join('')}</div>`).join('');
  return `<div class="kbd">${rows}</div>`;
}
let kbdHook=null;
function kbdKey(k){
  if(k==='Done'){S.kbd=null;kbdHook&&kbdHook('done');render(false);return}
  let v=S.tzInput;
  if(k==='⌫')v=v.slice(0,-1);else if(k==='space')v+=' ';else if(k==='⇧'){}else v+=k;
  S.tzInput=v;kbdHook&&kbdHook(v);render(false);
}

/* ───── demo chrome ───── */
let GROUPS=[];
function buildIndex(){
  const g={};ORDER.forEach(id=>{(g[P[id].group]=g[P[id].group]||[]).push(id)});
  $('#index').innerHTML=Object.entries(g).map(([n,ids])=>`<h4>${n}</h4>`+ids.map(id=>`<button class="${S.page===id?'on':''}" data-pg="${id}">${P[id].title}</button>`).join('')).join('');
}
function note_(){const p=P[S.page];$('#note').innerHTML=p.note?`<b>${p.title}:</b> ${p.note}`:''}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pg]');if(b){S.modal=null;S.saver=null;S.kbd=null;S.page=b.dataset.pg;S.hist=[];render()}});
function bar(){
  $('#bar').innerHTML=`<b>Accent</b>${Object.entries(TONES).map(([n,c])=>`<button class="sw ${S.accent===c?'on':''}" style="background:${c}" data-sw="${c}" title="${n}"></button>`).join('')}<b>Size</b><button onclick="sc(1)">1×</button><button onclick="sc(2)">2×</button><button onclick="sc(0)">Fit</button><button onclick="$('#tokens').classList.toggle('show')">Tokens</button>`;
}
document.addEventListener('click',e=>{const w=e.target.closest('[data-sw]');if(w){S.accent=w.dataset.sw;bar();render(false)}});
function sc(n){S.scale=n;fit()}
function fit(){const k=S.scale||Math.max(1,Math.min(3,(innerWidth-270)/500));$('#stage').style.zoom=k}
addEventListener('resize',()=>S.scale||fit());
