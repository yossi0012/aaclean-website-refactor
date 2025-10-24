(() => {'use strict';
  const LS='a11y_prefs_v1',$H=document.documentElement,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const read=()=>{try{return JSON.parse(localStorage.getItem(LS)||'{}')}catch{return{}}};
  const write=o=>{try{localStorage.setItem(LS,JSON.stringify(o))}catch{}};
  const st=Object.assign({scale:1,classes:[],cursor:'black'},read());
  // Clean up legacy a11y-fs-* classes from html element
  Array.from($H.classList).forEach(c=>{if(/^a11y-fs-/.test(c))$H.classList.remove(c);});
  if(Array.isArray(st.classes)) st.classes.forEach(c=>$H.classList.add(c));
  const sc = Number(st.scale || 1);
  if (sc !== 1) $H.style.setProperty('--a11y-scale', sc);
  $H.classList.remove('a11y-cursor-white','a11y-cursor-black');
  if(st.cursor==='white'){ $H.classList.add('a11y-cursor-white'); }
  function save(){const classes=[...$H.classList].filter(c=>/^a11y-/.test(c));write({scale:parseFloat(getComputedStyle($H).getPropertyValue('--a11y-scale'))||1,classes,cursor:$H.classList.contains('a11y-cursor-white')?'white':'black'})}
  function setScale(n){$H.style.setProperty('--a11y-scale',String(clamp(n,0.7,1.8)));save()}
  function getScale(){return parseFloat(getComputedStyle($H).getPropertyValue('--a11y-scale'))||1}
  function toggle(cls){$H.classList.toggle(cls);save()}
  function cursor(w){$H.classList.toggle('a11y-cursor-white',w);$H.classList.toggle('a11y-cursor-black',!w);save()}
  function speak(){if(!('speechSynthesis'in window))return;const s=speechSynthesis;if(s.speaking){s.cancel();return}let t=(document.body.innerText||'').replace(/\s+/g,' ').trim().slice(0,15000);if(!t)return;const u=new SpeechSynthesisUtterance(t);u.lang='he-IL';const v=s.getVoices().find(v=>String(v.lang).toLowerCase().startsWith('he'));if(v)u.voice=v;s.cancel();s.speak(u)}
  function ensureFAB(){if(!document.querySelector('.accessibility-fab, .fab-accessibility')){const b=document.createElement('button');b.type='button';b.className='accessibility-fab';b.setAttribute('aria-label','תפריט נגישות');document.body.appendChild(b)}}
  function ensurePanel(){let p=document.getElementById('a11y-panel');if(p)return p;p=document.createElement('div');p.id='a11y-panel';p.hidden=true;p.dir='rtl';p.setAttribute('role','dialog');p.setAttribute('aria-label','תפריט נגישות');p.innerHTML=`<div class="a11y-grid">
<button data-act="underline">הדגשת קישורים</button><button data-act="contrast">ניגודיות גבוהה</button>
<button data-act="scale-plus">טקסט +</button><button data-act="scale-minus">טקסט −</button>
<button data-act="tts">קריאת עמוד</button><button data-act="no-motion">ביטול הנפשות</button>
<button data-act="emph-font">הדגשת גופן</button><button data-act="readable-font">גופן קריא</button>
<button data-act="cursor-white">סמן לבן</button><button data-act="cursor-black">סמן שחור</button>
<button data-act="headings">הדגשת כותרות</button><button data-act="focus">ניווט מקלדת</button>
<a href="articles/accessibility-statement.html" target="_blank" rel="noopener">הצהרת נגישות</a></div>
<div class="a11y-row"><button data-act="reset" style="flex:1">איפוס</button></div>`;document.body.appendChild(p);return p}
  const panel=ensurePanel(), FAB_SEL='.accessibility-fab, .fab-accessibility';
  document.addEventListener('click',e=>{const fab=e.target.closest?.(FAB_SEL);if(fab){panel.hidden=!panel.hidden;e.stopPropagation()}},true);
  document.addEventListener('click',e=>{if(panel.hidden)return;if(!e.target.closest('#a11y-panel')&&!e.target.closest(FAB_SEL))panel.hidden=true});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!panel.hidden)panel.hidden=true;if('speechSynthesis'in window)speechSynthesis.cancel()}});
  panel.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;switch(b.dataset.act){
    case'underline':toggle('a11y-underline-links');break;case'contrast':toggle('a11y-contrast');break;
    case'no-motion':toggle('a11y-no-motion');break;case'emph-font':toggle('a11y-emphasize-font');break;
    case'readable-font':toggle('a11y-readable-font');break;case'headings':toggle('a11y-headings');break;
    case'focus':toggle('a11y-focus');break;case'cursor-white':cursor(true);break;case'cursor-black':cursor(false);break;
    case'scale-plus':setScale(getScale()+.1);break;case'scale-minus':setScale(getScale()-.1);break;
    case'tts':speak();break;case'reset':if('speechSynthesis'in window)speechSynthesis.cancel();['a11y-underline-links','a11y-contrast','a11y-no-motion','a11y-emphasize-font','a11y-readable-font','a11y-headings','a11y-focus','a11y-cursor-white','a11y-cursor-black'].forEach(c=>$H.classList.remove(c));$H.style.removeProperty('--a11y-scale');save();break;
  }});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ensureFAB,{once:true});else ensureFAB();
})();

/* === A11Y panel inject close-X + cross-FAB close v9 (2025-09-07) — start === */
(() => { try {
  const panel = document.getElementById('a11y-panel');
  if (panel && !panel.querySelector('.a11y-close')) {
    const x = document.createElement('button');
    x.type='button'; x.className='a11y-close'; x.setAttribute('aria-label','סגור'); x.textContent='✕';
    panel.prepend(x);
  }
  const hidePanel = () => {
    const p = document.getElementById('a11y-panel'); if (!p || p.hidden) return;
    p.hidden = true; try { window.speechSynthesis?.cancel(); } catch {}
  };
  // Close when clicking WhatsApp or Phone FABs (capture, non-intrusive)
  document.addEventListener('click', (e) => {
    if (e.target.closest?.('#fab-whatsapp, .fab-whatsapp, .fab-call')) hidePanel();
  }, true);
  // Close when pressing panel's X
  panel?.addEventListener('click', (e) => {
    if (e.target.closest('.a11y-close')) hidePanel();
  });
} catch {} })();
/* === /A11Y v9 === */