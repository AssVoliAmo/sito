// VoliAmo – menu e piede comuni a tutte le pagine
{
  const PAGINE = [
    ['index.html', 'Home'],
    ['vento.html', 'Vento'],
    ['webcams.html', 'Webcams'],
    ['track.html', 'Track live'],
    ['biposto.html', 'Biposto'],
    ['video.html', 'Video'],
    ['dove-si-vola.html', 'Dove si vola'],
  ];

  const qui = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  // il pittogramma originale di VoliAmo
  const ala = '<img src="logo.png" alt="" width="68" height="68">';

  const testata = document.getElementById('testata');
  if (testata) {
    testata.className = 'testata-sito';
    testata.innerHTML =
      '<div class="contenitore">' +
        // il nome porta alla home, il parapendio al simulatore (che chiede la password)
        '<span class="logo"><a href="index.html" title="Torna alla home" style="color:inherit;text-decoration:none">VoliAmo</a><a href="simulatore/" title="Simulatore di volo a vela" aria-label="Simulatore di volo a vela" style="display:inline-flex">' + ala + '</a></span>' +
        (qui === 'track' ? '<span class="orologio" aria-label="Ora"></span>' : '') +
        '<button class="apri-menu" aria-label="Apri il menu" aria-expanded="false">☰</button>' +
        '<ul class="menu">' +
          PAGINE.map(([url, nome]) => {
            const attiva = url.replace(/\.html$/, '') === qui ? ' aria-current="page"' : '';
            return '<li><a href="' + url + '"' + attiva + '>' + nome + '</a></li>';
          }).join('') +
        '</ul>' +
      '</div>';
    const oro = testata.querySelector('.orologio');
    if (oro) { const t = () => { const d = new Date(); oro.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }; t(); setInterval(t, 10000); }
    const bottone = testata.querySelector('.apri-menu');
    const menu = testata.querySelector('.menu');
    bottone.addEventListener('click', () => {
      const aperto = menu.classList.toggle('aperto');
      bottone.setAttribute('aria-expanded', aperto);
    });
  }

  const piede = document.getElementById('piede');
  if (piede) {
    piede.className = 'piede';
    piede.innerHTML =
      '<div class="contenitore">' +
        '<span>Ticino, Svizzera</span>' +
        '<span><a href="archivio.html" rel="nofollow" style="color:inherit;opacity:.6">Archivio</a> · © Matthews Pellegrini</span>' +
      '</div>';
  }
}
