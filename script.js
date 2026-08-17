/* MERIDIAN — scroll reveal / back-to-top / contact form */
(function () {
  'use strict';

  // --- scroll reveal ---------------------------------------------------
  var targets = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var show = function (el) { el.classList.add('is-in'); };

  if (!('IntersectionObserver' in window)) {
    targets.forEach(show);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        show(e.target);
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    targets.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) { show(el); return; }
      io.observe(el);
    });
    // 保険：何らかの理由で発火しない場合も必ず表示する
    setTimeout(function () { targets.forEach(show); }, 4000);
  }

  // --- back to top -----------------------------------------------------
  var toTop = document.getElementById('to-top');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    var toggle = function () {
      toTop.classList.toggle('is-visible', window.scrollY > 400);
    };
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
  }

  // --- contact form (デモ動作。実際の送信先に差し替えてください) --------
  var form = document.getElementById('contact-form');
  if (form) {
    var status = form.querySelector('.form__status');
    var button = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      button.disabled = true;
      button.textContent = '送信中…';
      setTimeout(function () {
        button.disabled = false;
        button.textContent = 'この内容で相談する';
        status.textContent = '送信ありがとうございます。2営業日以内にご返信します。';
        form.reset();
      }, 700);
    });
  }
})();
