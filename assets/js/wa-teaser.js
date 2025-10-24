/* === wa-teaser v1.1 — cyclic teaser near WA FAB (1.2s→9s, cycle ~18s) === */
(()=>{const $=s=>document.querySelector(s);const wa=$('.fab-whatsapp, #fab-whatsapp');if(!wa) return;const root=document.documentElement;if(root.dataset.waTeaserBound==='1') return;root.dataset.waTeaserBound='1';
  let box=$('.wa-teaser');
  if(!box){ box=document.createElement('div'); box.className='wa-teaser'; box.innerHTML='\n  <button class="wa-teaser-close" aria-label="סגירה">×</button>\n  <div class="wa-teaser-body">לחיצה אחת ונדבר ב‑WhatsApp ✓</div>';
    document.body.appendChild(box); }
  const openPhone=()=>document.querySelector('.call-chooser.is-open');
  const openA11y=()=>document.querySelector('#a11y-panel.is-open');
  const show=()=>{ if(openPhone()||openA11y()) return; box.classList.add('is-open'); };
  const hide=()=>{ box.classList.remove('is-open'); };
  let hideT=null, cycle=null, startT=null;
  const start=()=>{ clearTimeout(hideT); clearInterval(cycle); clearTimeout(startT);
    startT=setTimeout(()=>{ show(); hideT=setTimeout(hide,9000); cycle=setInterval(()=>{ show(); clearTimeout(hideT); hideT=setTimeout(hide,9000); },18000); },1200);
  };
  start();
  document.addEventListener('click',e=>{ const t=e.target.closest('.wa-teaser-close, .fab-whatsapp, #fab-whatsapp'); if(!t) return; hide(); /* keep cycle; it will re-open later */ });
  window.addEventListener('pageshow',()=>{ start(); });
})();
/* === /wa-teaser v1.1 === */
