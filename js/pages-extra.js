/* Screensavers, popups & notifications, calibration lock, tokens */
const LANGS=['English','中文','繁體中文','Русский','Deutsch','Français','Español','Italiano','Polski','Português','日本語','한국어','Türkçe','বাংলা'];

/* ───── screensavers ───── */
function saverHtml(n){
  const hint=`<div class="hintx">TOUCH TO WAKE</div>`;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  if(n==='ToyBro BD')return `<div class="saver" data-act="closesv"><div class="tb"><div class="halo"></div><div class="dots"></div>
    ${[[60,40],[400,60],[90,250],[420,230],[240,28]].map((p,i)=>`<i class="mdi star" style="left:${p[0]}px;top:${p[1]}px;animation-delay:${i*.45}s">${String.fromCodePoint(0xF04CE)}</i>`).join('')}
    <div class="logo"><img class="lg hopper" src="${S.logo.src}">${S.logo.def?'<div class="shine"></div>':''}</div>
    ${S.logo.def?'<div class="bd">BD</div>':''}<div class="sub">MAKE · PRINT · REPEAT</div></div>${hint}</div>`;
  if(n==='Snow')return `<div class="saver sv-snow" data-act="closesv" style="background:linear-gradient(#0c1420,#1a2a40)">${Array.from({length:46},()=>`<i style="left:${rnd(0,100)}%;animation-duration:${rnd(3,8)}s;animation-delay:-${rnd(0,8)}s;opacity:${rnd(.4,1)};transform:scale(${rnd(.6,1.5)})"></i>`).join('')}${hint}</div>`;
  if(n==='Stars')return `<div class="saver sv-stars" data-act="closesv">${Array.from({length:70},()=>`<i style="left:${rnd(0,100)}%;top:${rnd(0,100)}%;animation-delay:-${rnd(0,3)}s;animation-duration:${rnd(2,5)}s"></i>`).join('')}${hint}</div>`;
  if(n==='Analog Clock'){const d=new Date(),h=(d.getHours()%12+d.getMinutes()/60)*30,m=d.getMinutes()*6;return `<div class="saver" data-act="closesv" style="display:grid;place-items:center"><svg width="250" height="250" viewBox="-50 -50 100 100"><circle r="48" fill="#1A1A1F" stroke="#2C2C35" stroke-width="1.5"/>${Array.from({length:12},(_,i)=>`<line y1="-42" y2="-${i%3?38:35}" stroke="${i%3?'#9494A3':'#D4FF33'}" stroke-width="${i%3?1:2}" transform="rotate(${i*30})"/>`).join('')}<line y2="-26" stroke="#F7F7F5" stroke-width="3.2" stroke-linecap="round" transform="rotate(${h})"/><line y2="-37" stroke="#F7F7F5" stroke-width="2" stroke-linecap="round" transform="rotate(${m})"/><line y2="-40" stroke="#F45B9A" stroke-width="1" style="animation:spin 60s steps(60) infinite"/><circle r="2.5" fill="#D4FF33"/></svg>${hint}</div>`}
  if(n==='Retro LCD')return `<div class="saver sv-clock" data-act="closesv" style="background:#8aa07a;color:#27331f;font-family:Unbounded!important;text-shadow:2px 2px #6f8560">${new Date().toTimeString().slice(0,5)}${hint}</div>`;
  const bg={'Fluid Ribbons':'linear-gradient(135deg,#7CC4FA,#B77BFF,#F45B9A)','Fluid Clock':'linear-gradient(135deg,#B77BFF,#F45B9A)','Fluid Print':'linear-gradient(135deg,#D4FF33,#34D399)','Fluid Glass':'linear-gradient(135deg,#7CC4FA55,#ffffff22)','Retro Pipes':'#0d2b12','U1 Underwear':'linear-gradient(135deg,#FF9F43,#F45B9A)','3D Tips':'#24242B'}[n]||'#111113';
  return `<div class="saver sv-clock" data-act="closesv" style="background:${bg};color:${['Fluid Print'].includes(n)?'#111':'#fff'}">${n==='None'?'':new Date().toTimeString().slice(0,5)}${hint}</div>`;
}
function startSaver(n){S.saver=saverHtml(n);render(false)}
def('saver-demo','Screensavers','ToyBro BD (animated)',()=>`${hd('ToyBro',{accent:'BD saver',color:'pink',x:true})}<div class="card" style="flex:1;border-radius:20px;display:grid;place-items:center;text-align:center;padding:12px;gap:8px;background:linear-gradient(135deg,#2a0d05,#ff3300)"><img src="assets/toybro-logo.png" style="width:240px;filter:drop-shadow(0 6px 14px #0008)"><span class="sticker tone-paper num">BD</span></div>${bar2(btn('Preview animation','lime',{act:'tbplay',i:'play'}),btn('Change logo','',{go:'saver-logo',i:'image-edit-outline'}))}`,{tab:'settings',up:'saver-pick',x:false,note:'New: ToyBro BD saver. Logo pops in with a spring, floats, mascot hops, a shine sweeps the lettering, stars twinkle. Tap Preview.'});
ACT.tbplay=()=>startSaver('ToyBro BD');ACT.tbset=()=>{S.val.saver='ToyBro BD';toast('ToyBro BD set')};
def('saver-all','Screensavers','Preview all savers',()=>`${hd('Preview',{accent:'savers',color:'pink',x:true})}<div class="gal">${SAVERS.map(s=>`<div class="g sq tone-${['lime','lilac','pink','sky','amber'][s[0].length%5]}" data-act="svpv" data-s="${s[0]}">${s[0]}</div>`).join('')}</div>`,{tab:'settings',up:'display',x:false});
ACT.svpv=el=>startSaver(el.dataset.s);

/* ───── popups & notifications ───── */
const POP=[
 ['Update available','update','lime','upd'],
 ['Download progress','download','sky','dl'],
 ['Install & restart','restart','amber','inst'],
 ['Filament runout','alert-circle-outline','amber','runout'],
 ['Printer error','alert-octagon','pink','err'],
 ['Power-loss recovery','flash-alert','amber','ckpt'],
 ['Stop printing?','stop-circle-outline','pink','stop'],
 ['Exit calibration?','crosshairs-off','amber','excal'],
 ['Print finished','check-decagram','lime','done'],
 ['Ethernet unplugged','ethernet-off','sky','noeth'],
 ['Heater timeout','thermometer-alert','pink','heat'],
 ['Toast banner','bell-ring','lilac','banner'],
 ['Full-screen alarm','alarm-light','pink','alm'],
];
def('popups','Popups','Popups & notifications',()=>`${hd('Pop',{accent:'ups',color:'amber',x:false})}<div class="gal" style="grid-template-columns:repeat(3,1fr);overflow:auto">${POP.map(p=>`<div class="g sq tone-${p[2]}" style="height:58px" data-act="pop" data-p="${p[3]}"><span style="font-size:18px;margin-bottom:auto">${ic(p[1])}</span>${p[0]}</div>`).join('')}</div>`,{tab:'settings',x:false,note:'Every popup the real GUI can show. Tap one to preview it in place.'});
ACT.pop=el=>{const k=el.dataset.p;if(k==='banner')return banner('Print finished','benchy_PLA_2.gcode · 2 h 14 min','check-decagram','lime');if(k==='alm'){return ACT.alarmpv()}setModal(k)};
function banner(t,s,i,tone){S.toast2=`<div class="toast2"><div class="ic tone-${tone}">${ic(i)}</div><div><b>${t}</b><small>${s}</small></div></div>`;render(false);setTimeout(()=>{S.toast2=null;screen.querySelectorAll('.toast2').forEach(e=>e.remove())},3200)}
MODALS.dl=()=>dlg({title:'Downloading update',i:'download',t:'sky',html:`<div class="bar2" style="display:block"><div class="pb" style="height:10px"><i style="width:63%"></i></div><div class="num" style="font-size:10px;margin-top:6px;color:var(--sub)">63% · 118 / 187 MB</div></div>`,btns:[{l:'Cancel'}]});
MODALS.inst=()=>dlg({title:'Install and restart',i:'restart',t:'amber',body:'Wait for the printer and heaters to become idle. The GUI restarts when finished.',btns:[{l:'Later'},{l:'Install and restart',tone:'lime',toast:'Demo only'}]});
MODALS.runout=()=>dlg({title:'Filament runout',i:'alert-circle-outline',t:'amber',body:'Nozzle 2 ran out of filament. Insert filament for this nozzle, then reload.',btns:[{l:'Dismiss'},{l:'Reload',tone:'lime',toast:'Reloading…'}]});
MODALS.err=()=>dlg({title:'Printer event',i:'alert-octagon',t:'pink',body:'Code: 0003-0007-0001<br>Nozzle 3 temperature is not rising. Check the heater cable.',btns:[{l:'Close'},{l:'Explanation & solutions',tone:'amber'}]});
MODALS.ckpt=()=>dlg({title:'Saved print recovery available',i:'flash-alert',t:'amber',body:'The last print stopped unexpectedly at layer 112 of 270.',btns:[{l:'Discard save'},{l:'Recover print',tone:'lime',toast:'Recovering…'}]});
MODALS.stop=()=>dlg({title:'Stop printing?',i:'stop-circle-outline',t:'pink',body:'The current print will be cancelled and cannot be resumed.',btns:[{l:'Keep printing'},{l:'Stop',tone:'pink',toast:'Demo only'}]});
MODALS.excal=()=>dlg({title:'Want to exit Calibration?',i:'crosshairs-off',t:'amber',body:'Leaving now cancels the calibration in progress.',btns:[{l:'Stay'},{l:'Exit',tone:'pink',go:'home'}]});
MODALS.done=()=>dlg({title:'Print finished',i:'check-decagram',t:'lime',body:'benchy_PLA_2.gcode · 2 h 14 min',btns:[{l:'Close'},{l:'Print again',tone:'lime',toast:'Demo only'}]});
MODALS.heat=()=>dlg({title:'Heaters turned off',i:'thermometer-alert',t:'pink',body:'Idle timeout reached. Heaters were switched off to save power.',btns:[{l:'OK',tone:'lime'}]});

/* ───── calibration (locked) ───── */
def('cal','Calibration','Calibration (dock locked)',()=>`${hd('Calibrating',{accent:'…',color:'pink',x:false,right:`<button class="pill sq tone-pink" data-modal="excal">${ic('close')} Cancel</button>`})}
 <div class="card tone-pink" style="border-radius:22px;padding:14px;display:flex;gap:12px;align-items:center;color:var(--ink)"><div style="font-size:34px">${ic('crosshairs-gps')}</div><div style="flex:1"><div class="disp" style="font-size:18px">Homing calibration</div><div style="font-size:11px">Step 2 of 4 · keep the lid closed</div><div class="pb" style="margin-top:8px;height:9px;background:#0003"><i style="width:48%;background:var(--ink)"></i></div></div></div>
 ${note('Fixed: the real firmware lets you tap other pages mid-calibration and silently resets this screen. Here the dock locks, shakes, and says why. Tap the dock to try.')}`,{tab:'settings',up:'maint',x:false,locked:true,noDock:false});
def('cal-done','Calibration','Calibration finished',()=>`${hd('All',{accent:'done',color:'lime',x:true})}<div style="display:grid;place-items:center;flex:1;gap:8px"><div class="ico tone-lime" style="width:64px;height:64px;font-size:36px;border-radius:24px;display:grid;place-items:center;color:var(--ink)">${ic('check')}</div><div class="disp" style="font-size:18px">Calibration complete</div></div>`,{tab:'settings',up:'maint',x:false});

/* ───── tokens panel ───── */
(function(){
  const t=$('#tokens');
  const C=[['bg','#111113'],['card','#1A1A1F'],['cardAlt','#24242B'],['border','#2C2C35'],['text','#F7F7F5'],['subtext','#9494A3'],['lime','#D4FF33'],['lilac','#B77BFF'],['pink','#F45B9A'],['amber','#FF9F43'],['sky','#7CC4FA'],['success','#34D399'],['danger','#FF4D6A']];
  t.innerHTML=`<h4>Design tokens</h4><div class="tk">${C.map(c=>`<div><span style="background:${c[1]}"></span><b>${c[0]}</b><small>${c[1]}</small></div>`).join('')}</div><p>Fonts: Bricolage Grotesque 800 · Instrument Serif italic · Unbounded 700 · Space Grotesk 500/700</p>`;
})();

/* ───── custom screensaver logo (default: ToyBro BD) ───── */
const DEF_LOGO='assets/toybro-logo.png';
S.logo={src:DEF_LOGO,name:'ToyBro BD',def:true};
const svgLogo=(t,c1,c2)=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="420" height="103" viewBox="0 0 420 103"><rect x="4" y="14" width="75" height="75" rx="22" fill="${c1}"/><text x="92" y="70" font-family="Arial Black,sans-serif" font-size="52" fill="${c2}" stroke="#fff" stroke-width="3" paint-order="stroke">${t}</text></svg>`);
const STORE=[['maker-shop.png','/userdata/logos',svgLogo('MAKER','#D4FF33','#111')],['garage-lab.png','/userdata/logos',svgLogo('GARAGE','#7CC4FA','#F7F7F5')],['my-brand.png','USB · logos',svgLogo('BRAND','#B77BFF','#FF9F43')]];
def('saver-logo','Screensavers','Screensaver logo',()=>`${hd('Saver',{accent:'logo',color:'pink',x:true})}
 <div class="card" style="border-radius:18px;padding:8px 12px;display:flex;align-items:center;gap:12px;background:#1a0a06"><img src="${S.logo.src}" style="height:40px;max-width:190px;object-fit:contain"><div style="flex:1"><div class="disp" style="font-size:14px">${S.logo.name}</div><div style="font-size:10px;color:var(--sub)">${S.logo.def?'Default · built in':'Custom · from storage'}</div></div></div>
 ${glabel('Printer storage')}
 <div class="list">${[['ToyBro BD (default)','built in',DEF_LOGO]].concat(STORE.map(s=>[s[0],s[1],s[2]])).map(s=>`<div class="row sq" data-act="pickLogo" data-src="${s[2]}" data-n="${s[0].replace(' (default)','')}" style="min-height:44px"><img src="${s[2]}" style="width:78px;height:24px;object-fit:contain"><div class="t"><b style="font-size:13px">${s[0]}</b><small>${s[1]}</small></div><div class="rt">${S.logo.src===s[2]?`<span class="chk on">${ic('check')}</span>`:''}</div></div>`).join('')}</div>
 ${note('PNG with transparent background, wide format works best. Pick from /userdata/logos or a USB stick.')}
 ${bar2(`<label class="bt sq" style="cursor:pointer">${ic('folder-open')}<span>Browse (demo: this computer)</span><input type="file" accept="image/*" id="logofile" hidden></label>`,btn('Reset to ToyBro BD','',{act:'resetLogo'}),btn('Preview','lime',{act:'tbplay',i:'play'}))}`,
 {tab:'settings',up:'display',x:false,note:'New: any image from printer storage or USB can be the screensaver logo. ToyBro BD is the default.',after(){const f=$('#logofile');if(f)f.onchange=()=>{const x=f.files[0];if(!x)return;const r=new FileReader();r.onload=()=>{S.logo={src:r.result,name:x.name,def:false};render(false);toast('Logo set')};r.readAsDataURL(x)}}});
ACT.pickLogo=el=>{S.logo={src:el.dataset.src,name:el.dataset.n,def:el.dataset.src===DEF_LOGO};render(false)};
ACT.resetLogo=()=>{S.logo={src:DEF_LOGO,name:'ToyBro BD',def:true};render(false);toast('Back to ToyBro BD')};
