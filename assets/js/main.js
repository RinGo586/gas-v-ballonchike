(function() {
  // ===== Переключатель темы =====
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('gas-theme'); } catch(e) {}
  if (stored) root.setAttribute('data-theme', stored);

  document.getElementById('themeToggle').addEventListener('click', function() {
    var cur = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', cur);
    try { localStorage.setItem('gas-theme', cur); } catch(e) {}
  });

  // ===== Scroll reveal (IntersectionObserver) =====
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(function(el) { io.observe(el); });
    // Failsafe: если за 2.5с элемент всё ещё скрыт, принудительно показываем
    setTimeout(function() {
      reveals.forEach(function(el) { el.classList.add('in'); });
    }, 2500);
  } else {
    reveals.forEach(function(el) { el.classList.add('in'); });
  }

  // ===== При клике по якорю навигации — форсируем появление целевой секции =====
  document.querySelectorAll('.nav__links a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function() {
      var id = a.getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) {
        // Небольшая задержка, чтобы скролл начался, затем принудительно показываем
        setTimeout(function() {
          sec.querySelectorAll('.reveal').forEach(function(el) { el.classList.add('in'); });
        }, 350);
      }
    });
  });

  // ===== Подсветка активного пункта меню =====
  var links = document.querySelectorAll('.nav__links a');
  var sections = [];
  links.forEach(function(a) {
    var id = a.getAttribute('href').slice(1);
    var sec = document.getElementById(id);
    if (sec) sections.push({ sec: sec, link: a });
  });
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        var match = sections.find(function(s) { return s.sec === e.target; });
        if (match) {
          if (e.isIntersecting) {
            links.forEach(function(l) { l.style.color = ''; l.style.background = ''; });
            match.link.style.color = 'var(--c-primary-2)';
            match.link.style.background = 'var(--c-surface-2)';
          }
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function(s) { navIO.observe(s.sec); });
  }
})();
