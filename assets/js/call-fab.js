/* === call-fab v2.1 — single-listener, safety closes === */
(()=>{const r=document.documentElement;if(r.dataset.callFabBound==='1')return;const $=s=>document.querySelector(s);
  const fab=$('.fab-call'), dlg=$('.call-chooser'), bd=$('.call-chooser-backdrop');
  if(!fab||!dlg||!bd){r.dataset.callFabBound='1';return}
  let isOpen=false,last=null;const closeSel='.call-close,.call-chooser-close,.dialog-close,[aria-label*="סגירה" i],[aria-label*="סגור" i],[aria-label*="Close" i]';
  const clearInline=()=>{try{dlg.style.insetInlineStart='';dlg.style.insetInlineEnd='';dlg.style.bottom='';dlg.style.top='';dlg.style.left='';dlg.style.right='';}catch(_){} };
  const open=()=>{clearInline();dlg.classList.add('is-open');bd.classList.add('is-open');dlg.removeAttribute('hidden');bd.removeAttribute('hidden');dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');fab.setAttribute('aria-expanded','true');isOpen=true;last=fab;const first=dlg.querySelector('button,[href],input,select,textarea');first&&first.focus({preventScroll:true});};
  const close=()=>{dlg.classList.remove('is-open');bd.classList.remove('is-open');dlg.setAttribute('hidden','');bd.setAttribute('hidden','');fab.setAttribute('aria-expanded','false');isOpen=false;last&&last.focus({preventScroll:true});};
  document.addEventListener('click',e=>{const t=e.target.closest('.fab-call, .call-chooser-backdrop, '+closeSel+', .accessibility-fab'); if(!t) return;
    if(t.matches('.accessibility-fab')){ if(isOpen) close(); return; }
    if(t===fab){ e.preventDefault(); isOpen?close():open(); }
    else if(t===bd||t.matches(closeSel)||t.closest(closeSel)){ e.preventDefault(); close(); }
  },{passive:false});
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&isOpen) close(); });
  r.dataset.callFabBound='1';
})();
/* === /call-fab v2.1 === */