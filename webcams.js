// ELENCO DELLE WEBCAM
// Per aggiungerne una basta copiare una riga e cambiare i dati.
//   tipo 'foto'     → immagine .jpg che si aggiorna da sola
//   tipo 'video'    → stream .m3u8 (video in diretta)
//   tipo 'panorama' → visore Roundshot 360°
//   ogni: secondi tra un aggiornamento e l'altro (solo per le foto)
//   src: indirizzo dell'immagine; se ne metti due [a, b], prova il secondo quando il primo non va

const windy = id => [
  'https://imgproxy.windy.com/_/full/plain/current/' + id + '/original.jpg?v=2',
  'https://images-webcams.windy.com/' + String(id).slice(-2) + '/' + id + '/current/full/' + id + '.jpg',
];

const WEBCAM = [
  // in questo ordine compaiono sulla pagina: da nord a sud delle Alpi
  { zona: 'Panorami 360°', nome: 'Aeroporto di Berna-Belp (LSZB)', tipo: 'panorama', src: 'https://bernairport.roundshot.com/' },
  { zona: 'Svizzera centrale e Vallese', nome: 'Pilatus – Lucerna', dir: 'nord', tipo: 'foto', src: windy(1445250653), ogni: 300 },
  { zona: 'Svizzera centrale e Vallese', nome: 'Wolfenschiessen-Büelen – Nidvaldo', dir: 'est', tipo: 'foto', src: windy(1356083123), ogni: 300 },
  { zona: 'Svizzera centrale e Vallese', nome: "Konkordiahütte – Ghiacciaio dell'Aletsch", tipo: 'foto', src: windy(1371735012), ogni: 300 },
  { zona: 'Panorami 360°', nome: 'Eggishorn – Aletsch Arena', tipo: 'panorama', src: 'https://aletschbahnen.roundshot.com/eggishorn/' },
  { zona: 'Svizzera centrale e Vallese', nome: 'Matterhorn Glacier Paradise – Zermatt', tipo: 'panorama', src: 'https://zbag.roundshot.com/matterhornglacierparadise/' },
  { zona: 'Gottardo, Uri e Grigioni', nome: 'Nätschen – Andermatt', tipo: 'foto', src: 'https://webcam.skiarena.ch/naetschen/image.jpg' },
  { zona: 'Gottardo, Uri e Grigioni', nome: "Passo dell'Oberalp", tipo: 'foto', src: 'https://webcam.skiarena.ch/oberalppass/image.jpg' },
  { zona: 'Panorami 360°', nome: 'Gütsch – Andermatt', tipo: 'panorama', src: 'https://andermatt-sedrun-disentis.roundshot.com/guetsch/' },
  { zona: 'Gottardo, Uri e Grigioni', nome: 'Gurschen – Andermatt', dir: 'nord', tipo: 'foto', src: 'https://www.sky-cam.ch/skiarena/gurschen_N/gurschen_N.jpg' },
  { zona: 'Panorami 360°', nome: 'Gemsstock – Andermatt', tipo: 'panorama', src: 'https://andermatt-sedrun-disentis.roundshot.com/gemsstock/' },
  { zona: 'Gottardo, Uri e Grigioni', nome: 'Albert-Heim-Hütte – Realp', dir: 'ovest', tipo: 'foto', src: 'https://www.albertheimhuette.ch/webcam/albertheimhuette_west.jpg' },
  { zona: 'Gottardo, Uri e Grigioni', nome: 'Albert-Heim-Hütte – Realp', dir: 'est', tipo: 'foto', src: 'https://www.albertheimhuette.ch/webcam/albertheimhuette_ost.jpg' },
  { zona: 'Ticino', nome: 'Passo del San Gottardo', dir: 'sud', tipo: 'foto', src: 'https://webcam.afbn.ch/H_OSG_017,200_S_KAM_001_Sued.jpg' },
  { zona: 'Ticino', nome: 'Varozzei – Airolo', tipo: 'foto', src: 'https://www.airolo.ch/air_webcam/valbianca4/default.jpg' },
  { zona: 'Ticino', nome: 'Airolo-Pesciüm (cam 2)', tipo: 'foto', src: 'https://www.airolo.ch/air_webcam/valbianca2/current.jpg' },
  { zona: 'Ticino', nome: 'Airolo-Pesciüm (cam 5)', tipo: 'foto', src: 'https://www.airolo.ch/air_webcam/valbianca5/current.jpg' },
  { zona: 'Ticino', nome: 'Passo del Lucomagno', dir: 'sud', tipo: 'foto', src: 'https://lukmanierpass.com/webcam_luk/current.jpg' },
  { zona: 'Ticino', nome: 'Aeroporto di Ambrì', dir: 'nord-ovest', tipo: 'foto', src: windy(1017402470), ogni: 300 },
  { zona: 'Ticino', nome: 'Carì Paese – Leventina', dir: 'est', tipo: 'foto', src: 'https://cari.swiss/webcam/partenza.jpg' },
  { zona: 'Ticino', nome: 'Carì 2000 – Leventina', tipo: 'foto', src: 'https://cari.swiss/webcam/cari2000M.jpg' },
  { zona: 'Ticino', nome: 'Carì Laghetto – Leventina', dir: 'ovest', tipo: 'foto', src: 'https://cari.swiss/webcam/vetta.jpg' },
  { zona: 'Ticino', nome: 'Nara – Valle di Blenio', tipo: 'foto', src: 'https://www.nara.ch/webcam/web/current.jpg' },
  { zona: 'Ticino', nome: 'Capanna Gorda – Valle di Blenio', dir: 'sud', tipo: 'foto', src: windy(1554986661), ogni: 300 },
  { zona: 'Ticino', nome: 'Tarnolgio', dir: 'sud-ovest', tipo: 'foto', src: 'https://www.tarnolgio.ch/webcam00.jpg' },
  { zona: 'Panorami 360°', nome: 'Pizzo Matro', tipo: 'panorama', src: 'https://pizzomatro.roundshot.com/' },
  { zona: 'Ticino', nome: 'Bosco/Gurin – Vallemaggia', tipo: 'foto', src: windy(1622050740), ogni: 300 },
  { zona: 'Ticino', nome: 'Bosco/Gurin – Vallemaggia', dir: 'est', tipo: 'foto', src: windy(1621448605), ogni: 300 },
  { zona: 'Ticino', nome: 'Lodrino – Riviera', dir: 'nord-est', tipo: 'foto', src: 'https://tuks.ch/webcam/htv000M.jpg' },
  { zona: 'Ticino', nome: 'Bellinzona', dir: 'est', tipo: 'foto', src: 'https://www.softmail.ch/webcam/mylivecamerafeed.jpg' },
  { zona: 'Ticino', nome: 'Vogorno – Valle Verzasca', dir: 'sud', tipo: 'foto', src: windy(1296246799), ogni: 300 },
  { zona: 'Ticino', nome: 'Cardada – Cimetta, Locarno', tipo: 'foto', src: 'https://webticino.ch/cardada/webcam/cimetta.jpg' },
  { zona: 'Ticino', nome: 'Gordola – Piano di Magadino', dir: 'ovest', tipo: 'foto', src: 'https://swisshelicopter.ch/webcam/gordola/gordola.jpg' },
  { zona: 'Panorami 360°', nome: 'Monte Tamaro', tipo: 'panorama', src: 'https://monte-tamaro.roundshot.com/' },
  { zona: 'Italia', nome: "Aviosuperficie di Masera – Val d'Ossola", tipo: 'foto', src: windy(1793887758), ogni: 300 },
  { zona: 'Italia', nome: 'Aeroporto di Verzago – Alzate Brianza (LILB)', tipo: 'foto', src: 'https://avl.it/wp-content/uploads/webcam-LILB/CAM01.jpg' },
  { zona: 'Italia', nome: 'Aeroporto di Verzago – Alzate Brianza (LILB)', tipo: 'foto', src: 'https://avl.it/wp-content/uploads/webcam-LILB/CAM03.jpg' },
  { zona: 'Italia', nome: 'Aeroporto di Varese – Calcinate del Pesce', tipo: 'video', src: 'https://streaming.acao.it/tp28/index.m3u8' },
];
