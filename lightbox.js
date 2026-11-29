(function () {
  var lb = document.getElementById('lightbox');
  if (!lb) return;
  var img = document.getElementById('lightboxImg');
  var cap = document.getElementById('lightboxCaption');
  var closeBtn = lb.querySelector('.lightbox-close');
  var lastFocus = null;

  function open(btn) {
    var source = btn.querySelector('img');
    var fig = btn.closest('figure');
    var title = fig && fig.querySelector('figcaption strong');
    var text = fig && fig.querySelector('figcaption');
    img.src = source.getAttribute('src');
    img.alt = source.getAttribute('alt') || '';
    cap.textContent = text ? text.textContent.replace(/\s+/g, ' ').trim() : '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lastFocus = btn;
    closeBtn.focus();
  }

  function close() {
    lb.hidden = true;
    img.src = '';
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('.shot-open').forEach(function (btn) {
    btn.addEventListener('click', function () { open(btn); });
  });

  closeBtn.addEventListener('click', close);
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) close();
  });
})();
