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
  // parapendio disegnato (al posto del vecchio Pittogramma.jpg)
  const ala = '<svg viewBox="0 0 70 62" aria-hidden="true">' +
    '<path d="M6 22C14 6 40 0 62 6C56 5 34 8 16 26C12 30 4 30 6 22Z" fill="#000"/>' +
    '<path d="M14 25L44 50M24 16L45 49M36 10L46 49M50 7L47 49M60 7L48 49" stroke="#000" stroke-width=".8" fill="none"/>' +
    '<circle cx="47" cy="48" r="2.6" fill="#000"/><path d="M47 50L44 58M47 50L52 56M44 53L53 52" stroke="#000" stroke-width="2" stroke-linecap="round"/></svg>';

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
        '<span>Ticino, Svizzera</span>' +
        '<span>© Matthews Pellegrini</span>' +
      '</div>';
  }
}
