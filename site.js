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
        '<a class="logo" href="track.html?volo=1" title="Apri la mappa in modalità volo">VoliAmo' + ala + '</a>' +
        '<button class="apri-menu" aria-label="Apri il menu" aria-expanded="false">☰</button>' +
        '<ul class="menu">' +
          PAGINE.map(([url, nome]) => {
            const attiva = url.replace(/\.html$/, '') === qui ? ' aria-current="page"' : '';
            return '<li><a href="' + url + '"' + attiva + '>' + nome + '</a></li>';
          }).join('') +
        '</ul>' +
      '</div>';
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
