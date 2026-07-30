function pad(n) { return String(n).padStart(2, '0'); }

function tickClock() {
  const el = document.getElementById('clock');
  if (!el) return;
  const d = new Date();
  el.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
}
setInterval(tickClock, 1000);
tickClock();

const buildDateEl = document.getElementById('build-date');
if (buildDateEl) buildDateEl.textContent = new Date().toLocaleDateString();

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    document.getElementById('form-status').textContent =
      'Thanks, ' + name + '! (This is a demo — no message was actually sent.)';
    contactForm.reset();
  });
}
