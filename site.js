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
    ['cross-country.html', 'Cross Country'],
  ];

  const qui = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  const ala = '<svg viewBox="0 0 34 20" aria-hidden="true"><path d="M2 12C8 3 26 3 32 12" fill="none" stroke="#ff6b2c" stroke-width="4" stroke-linecap="round"/><path d="M12 11l5 7 5-7" fill="none" stroke="#fff" stroke-width="1.5"/></svg>';

  const testata = document.getElementById('testata');
  if (testata) {
    testata.className = 'testata-sito';
    testata.innerHTML =
      '<div class="contenitore">' +
        '<a class="logo" href="index.html">' + ala + 'VoliAmo</a>' +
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
        '<span>© ' + new Date().getFullYear() + ' Matthews Pellegrini · VoliAmo</span>' +
        '<span>Ticino, Svizzera</span>' +
      '</div>';
  }
}
