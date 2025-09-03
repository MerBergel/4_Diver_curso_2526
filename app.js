// Accesibilidad: smooth scroll y menú responsive
(function(){
  // Smooth scroll para anclas internas
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if(id.length > 1){
        const el = document.querySelector(id);
        if(el){
          e.preventDefault();
          el.scrollIntoView({behavior:'smooth', block:'start'});
          // Cerrar menú en móvil tras navegar
          const nav = document.getElementById('mainNav');
          if(nav && nav.classList.contains('open')){
            nav.classList.remove('open');
            const btn = document.getElementById('menuBtn');
            if(btn) btn.setAttribute('aria-expanded','false');
          }
        }
      }
    });
  });

  // Menú responsive
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');
  if(btn && nav){
    btn.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', opened ? 'true' : 'false');
    });
  }
})();