// Service Plus Electrical — concept site scripts
(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-toggle');
  var nav = document.querySelector('nav.main');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Quote and help-request forms.
  // With a Web3Forms key set in _data/business.yml, the form has a data-endpoint
  // and sends for real. Without one, it stays in preview mode and sends nothing.
  document.querySelectorAll('form.quote').forEach(function (form) {
    var ok = form.querySelector('.form-ok');
    var err = form.querySelector('.form-err');
    var btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (ok) ok.style.display = 'none';
      if (err) err.style.display = 'none';
      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {                       // preview mode
        if (ok) ok.style.display = 'block';
        form.reset();
        return;
      }
      var data = {};
      new FormData(form).forEach(function (v, k) {
        data[k] = data[k] ? data[k] + ', ' + v : v;   // keeps every ticked box
      });
      if (btn) btn.disabled = true;
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.success !== false; }); })
        .then(function (sent) {
          if (!sent) throw new Error('not sent');
          if (ok) ok.style.display = 'block';
          form.reset();
        })
        .catch(function () { if (err) err.style.display = 'block'; })
        .then(function () { if (btn) btn.disabled = false; });
    });
  });

  // "Get a Quote" / "Request a Quote" buttons open the pop-up instead of leaving the page.
  // Without JavaScript (or on old browsers) they still go to the Contact page.
  var modal = document.getElementById('quote-modal');
  if (modal && typeof modal.showModal === 'function') {
    var open = function (e) {
      e.preventDefault();
      modal.querySelectorAll('.form-ok, .form-err').forEach(function (m) { m.style.display = 'none'; });
      if (nav) nav.classList.remove('open');
      modal.showModal();
      var first = modal.querySelector('input');
      if (first) first.focus();
    };
    document.querySelectorAll('a[href$="contact.html"]').forEach(function (a) {
      if (/quote/i.test(a.textContent)) a.addEventListener('click', open);
    });
  }

  // Any element with data-modal="id" opens that pop-up
  document.querySelectorAll('[data-modal]').forEach(function (el) {
    var d = document.getElementById(el.getAttribute('data-modal'));
    if (!d || typeof d.showModal !== 'function') return;
    el.addEventListener('click', function (e) {
      e.preventDefault();
      d.querySelectorAll('.form-ok, .form-err').forEach(function (m) { m.style.display = 'none'; });
      d.showModal();
      var first = d.querySelector('select, input'); if (first) first.focus();
    });
  });

  // Close buttons and backdrop clicks for every pop-up
  document.querySelectorAll('dialog').forEach(function (d) {
    var x = d.querySelector('.qm-close');
    if (x) x.addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  });
})();
