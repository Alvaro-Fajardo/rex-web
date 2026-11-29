(function () {
  var overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Captura ampliada');
  overlay.hidden = true;

  var closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'lightbox-close';
  closeBtn.setAttribute('aria-label', 'Cerrar');
  closeBtn.textContent = '\u2715';

  var img = document.createElement('img');
  img.alt = '';

  var cap = document.createElement('p');
  cap.className = 'lightbox-caption';

  overlay.appendChild(closeBtn);
  overlay.appendChild(img);
  overlay.appendChild(cap);
  document.body.appendChild(overlay);

  var lastFocus = null;

  function open(btn) {
    var source = btn.querySelector('img');
    if (!source) return;
    var fig = btn.closest('figure');
    var text = fig ? fig.querySelector('figcaption') : null;
    img.src = source.getAttribute('src');
    img.alt = source.getAttribute('alt') || '';
    cap.textContent = text ? text.textContent.replace(/\s+/g, ' ').trim() : '';
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    lastFocus = btn;
    closeBtn.focus();
  }

  function close() {
    overlay.hidden = true;
    img.src = '';
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('.shot-open').forEach(function (btn) {
    btn.addEventListener('click', function () { open(btn); });
  });

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) close();
  });
})();
