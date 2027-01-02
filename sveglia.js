/* VoliAmo · schermo sempre acceso durante il volo.
   voliamoSveglia(true) tiene acceso lo schermo finché non si chiama voliamoSveglia(false).
   1) Screen Wake Lock del browser (Chrome, Android, Safari recente), ripreso da solo se il telefono lo toglie
      (pagina nascosta e poi riaperta, batteria, ecc.).
   2) Su iPhone/iPad e dove il Wake Lock manca: un video nero muto di 10 s in loop, minuscolo e invisibile
      (il vecchio trucco di NoSleep): finché un video gira, iOS non spegne lo schermo. */
(function () {
  let want = false, lock = null, vid = null, timer = null;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function video(on) {
    if (on) {
      if (!vid) {
        vid = document.createElement('video');
        vid.setAttribute('playsinline', ''); vid.setAttribute('muted', ''); vid.muted = true; vid.loop = true;
        vid.setAttribute('aria-hidden', 'true'); vid.src = '/sveglia.mp4';
        vid.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none;z-index:-1';
        document.body.appendChild(vid);
      }
      if (vid.paused) vid.play().catch(() => {});
    } else if (vid) { vid.pause(); }
  }
  async function prendi() {
    if (!want || document.hidden) return;
    if (ios || !('wakeLock' in navigator)) video(true);
    if ('wakeLock' in navigator && !lock) {
      try {
        lock = await navigator.wakeLock.request('screen');
        lock.addEventListener('release', () => { lock = null; if (want) setTimeout(prendi, 1000); });
      } catch (e) { lock = null; video(true); }   // rifiutato: resta il video
    }
  }
  window.voliamoSveglia = function (on) {
    want = !!on;
    if (want) { prendi(); if (!timer) timer = setInterval(prendi, 20000); }
    else {
      clearInterval(timer); timer = null; video(false);
      if (lock) { lock.release().catch(() => {}); lock = null; }
    }
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) prendi(); });
  // iOS fa partire il video solo dopo un tocco: al primo tocco sulla pagina si riprova
  ['pointerdown', 'touchend', 'click'].forEach(t => document.addEventListener(t, () => { if (want) prendi(); }, {passive: true, capture: true}));
})();
