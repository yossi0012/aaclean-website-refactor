/* === fabs-bootstrap v2 — ensure FABs & chooser exist (no duplicates) === */
(()=>{const d=document,$=s=>d.querySelector(s);if(d.documentElement.dataset.fabsBoot==='1')return;d.documentElement.dataset.fabsBoot='1';
  // WhatsApp FAB
  if(!$('.fab-whatsapp, #fab-whatsapp')){
    const a=d.createElement('a');
    a.className='fab-whatsapp'; a.id='fab-whatsapp';
    a.href='https://wa.me/+972526886234?text=%D7%94%D7%99%D7%99%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8';
    a.target='_blank'; a.rel='noopener'; a.setAttribute('aria-label','פתיחת וואטסאפ');
    (d.body||d.documentElement).appendChild(a);
  }
  // Phone FAB
  if(!$('.fab-call')){
    const b=d.createElement('button');
    b.className='fab-call'; b.type='button';
    b.setAttribute('aria-label','בחרו איש קשר לחיוג'); b.setAttribute('aria-controls','call-chooser'); b.setAttribute('aria-expanded','false');
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.02.74-.25 1.02l-2.2 2.2z"/></svg>';
    (d.body||d.documentElement).appendChild(b);
  }
  // Phone chooser dialog + backdrop
  if(!$('.call-chooser')){
    const wrap=d.createElement('div'); wrap.className='call-chooser'; wrap.id='call-chooser'; wrap.setAttribute('hidden','');
    wrap.innerHTML='\n<div class="call-chooser-card" role="dialog" aria-modal="true" aria-labelledby="call-chooser-title">\n  <h3 id="call-chooser-title">בחרו למי לחייג</h3>\n  <a class="call-option" data-name="אדיר"  href="tel:+972524033393"  aria-label="התקשר לאדיר">\n    <span>אדיר</span><small dir="ltr" class="call-number">052-4033393</small>\n  </a>\n  <a class="call-option" data-name="אביעד" href="tel:+972526886234" aria-label="התקשר לאביעד">\n    <span>אביעד</span><small dir="ltr" class="call-number">052-6886234</small>\n  </a>\n  <button class="call-close" type="button" aria-label="סגירה">×</button>\n</div>';
    (d.body||d.documentElement).appendChild(wrap);
  }
  if(!$('.call-chooser-backdrop')){
    const bd=d.createElement('div'); bd.className='call-chooser-backdrop'; bd.setAttribute('hidden','');
    (d.body||d.documentElement).appendChild(bd);
  }
})();
/* === /fabs-bootstrap v2 === */
