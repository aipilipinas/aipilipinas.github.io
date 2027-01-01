// Newsletter sign-up forms (see _includes/newsletter-signup.html).
// Sends the email to the Google Apps Script web app and shows its real reply.
// No cookies are sent (credentials: 'omit'), so Google's multi-account
// redirect can't interfere.
(function () {
  var MSG = {
    working: 'Subscribing\u2026',
    slow: 'Still working\u2026 this can take a few seconds.',
    invalid: 'Please enter a valid email address, like name@example.com.',
    busy: 'We\u2019re getting a lot of sign-ups right now. Please try again later.',
    too_fast: 'Please wait a moment and try again.',
    error: 'Something went wrong. Please try again, or message us on Facebook.',
    offline: 'Newsletter sign-up isn\u2019t connected yet (preview only).'
  };
  var loadedAt = Date.now();
  var EMAIL_RE = /^[a-z0-9][a-z0-9._%+-]{0,63}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,24}$/;

  document.querySelectorAll('form.ap-newsletter').forEach(function (form) {
    var input = form.querySelector('input[name="email"]');
    var btn = form.querySelector('button[type="submit"]');
    var label = form.querySelector('.ap-newsletter__btn-label');
    var status = form.querySelector('.ap-newsletter__status');
    var fields = form.querySelector('.ap-newsletter__fields');
    var done = form.querySelector('.ap-newsletter__done');
    var slowTimer;

    function say(text, kind) {
      status.textContent = text || '';
      form.classList.remove('is-error');
      if (kind) form.classList.add(kind);
    }
    function busy(on) {
      form.classList.toggle('is-busy', on);
      form.setAttribute('aria-busy', on ? 'true' : 'false');
      btn.disabled = on;
      input.readOnly = on;
      label.textContent = on ? MSG.working : 'Subscribe';
      clearTimeout(slowTimer);
      if (on) slowTimer = setTimeout(function () { say(MSG.slow); }, 8000);
    }
    function success() {
      fields.hidden = true;
      done.hidden = false;
      say('');
      var t = done.querySelector('.ap-newsletter__done-title');
      t.setAttribute('tabindex', '-1');
      t.focus();
    }

    form.querySelector('.ap-newsletter__again').addEventListener('click', function () {
      form.reset();
      done.hidden = true;
      fields.hidden = false;
      input.focus();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.classList.contains('is-busy')) return;
      var email = input.value.trim().toLowerCase();
      if (!EMAIL_RE.test(email)) {
        say(MSG.invalid, 'is-error'); input.setAttribute('aria-invalid', 'true'); input.focus(); return;
      }
      input.removeAttribute('aria-invalid');
      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) { say(MSG.offline, 'is-error'); return; }
      say('');
      busy(true);
      fetch(endpoint, {
        method: 'POST',
        credentials: 'omit',
        body: new URLSearchParams({
          email: email,
          website: form.querySelector('input[name="website"]').value,
          page: location.pathname,
          elapsed: String(Date.now() - loadedAt)
        })
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          busy(false);
          if (d && d.ok) { success(); return; }
          var key = d && d.error === 'invalid_email' ? 'invalid' : (d && MSG[d.error] ? d.error : 'error');
          say(MSG[key], 'is-error');
          if (key === 'invalid') input.setAttribute('aria-invalid', 'true');
        })
        .catch(function () { busy(false); say(MSG.error, 'is-error'); });
    });
  });
})();
