/* FAQ accordion (one-open) – shared */
document.addEventListener('DOMContentLoaded', function(){
  var roots = document.querySelectorAll('#faq-section, .faq-section, [data-faq]');
  roots.forEach(function(root){
    var items = Array.from(root.querySelectorAll('.faq-item'));
    // אל תסמכו על animated-element בתוך ה-FAQ
    items.forEach(function(it){ it.classList.remove('animated-element'); });

    function closeItem(it){
      var q = it.querySelector('.faq-question');
      var a = it.querySelector('.faq-answer');
      if (!q || !a) return;
      it.classList.remove('open','active');
      q.setAttribute('aria-expanded','false');
      a.style.maxHeight = '0px';
      a.hidden = true;
    }
    function openItem(it){
      var q = it.querySelector('.faq-question');
      var a = it.querySelector('.faq-answer');
      if (!q || !a) return;
      it.classList.add('open','active');
      q.setAttribute('aria-expanded','true');
      a.hidden = false;
      a.style.maxHeight = '0px';
      requestAnimationFrame(function(){
        a.style.maxHeight = a.scrollHeight + 'px';
      });
    }

    // אתחול: הכל סגור (גם בדף המורחב)
    items.forEach(closeItem);

    // מאזינים
    items.forEach(function(item){
      var q = item.querySelector('.faq-question');
      if (!q) return;
      q.setAttribute('role','button');
      q.setAttribute('tabindex','0');
      var a = item.querySelector('.faq-answer');
      if (a && !a.id) { a.id = 'faq-' + Math.random().toString(36).slice(2); }
      if (a) q.setAttribute('aria-controls', a.id);

      function onToggle(e){
        e.preventDefault();
        var isOpen = item.classList.contains('open');
        items.forEach(closeItem);
        if (!isOpen) openItem(item);
      }
      q.addEventListener('click', onToggle);
      q.addEventListener('keydown', function(e){
        if (e.key === 'Enter' || e.key === ' ') onToggle(e);
      });
      q.addEventListener('mousedown', function(e){ e.preventDefault(); });
    });

    // תיקון גובה בעת שינוי גודל חלון לפריט הפתוח
    window.addEventListener('resize', function(){
      var open = root.querySelector('.faq-item.open .faq-answer');
      if (open) open.style.maxHeight = open.scrollHeight + 'px';
    });
  });
});