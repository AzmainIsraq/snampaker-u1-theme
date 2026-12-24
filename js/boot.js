if(location.search.indexOf("shot")>=0)document.body.classList.add("shotmode");
const _st=new URLSearchParams(location.search).get("st");if(_st)S.pstate=_st;
/* Boot */
const _bar=bar;
bar=function(){
  _bar();
  $('#bar').insertAdjacentHTML('beforeend',`<b>Print</b>${['idle','printing','paused','done'].map(s=>`<button class="${S.pstate===s?'on':''}" onclick="S.pstate='${s}';bar();render(false)">${s}</button>`).join('')}`);
};
bar();fit();
const h=location.hash.slice(1);
if(h){if(P[h]||h.startsWith('saver:')){if(P[h])S.page=h}else if(MODALS[h]){S.modal=MODALS[h]()}}
render();if(h.startsWith('saver:'))startSaver(decodeURIComponent(h.slice(6)));
