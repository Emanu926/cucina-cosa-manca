// Terazzi's Kitchen: l'app si apre anche senza segnale (ultima copia); si chiede sempre prima alla rete.
// File SCRITTO DA app_ricette.py: non modificarlo a mano.
const CACHE = 'tk-v8-67bd2f';
const GUSCIO = [
  './',
  'index.html',
  'manca.html',
  'manifest.webmanifest',
  'icona-180.png',
  'icona-192.png',
  'icona-512.png',
  'In%20casa.html',
  'Nuove%20ricette/Antipasti/Antipasti.html',
  'Nuove%20ricette/Antipasti/Carpaccio%20di%20zucchine%20marinate%20con%20limone%20e%20Parmigiano.html',
  'Nuove%20ricette/Antipasti/Finocchio%20e%20arancia%20con%20bottarga.html',
  'Nuove%20ricette/Antipasti/Gamberi%20saltati%20con%20burro%20chiarificato%2C%20aglio%20e%20limone.html',
  'Nuove%20ricette/Antipasti/Guacamole%20su%20cracker%20con%20prosciutto%20crudo.html',
  'Nuove%20ricette/Antipasti/Pomodorini%20e%20mozzarella%20con%20olio%20e%20scorza%20di%20limone.html',
  'Nuove%20ricette/Antipasti/Tartine%20con%20crema%20di%20tonno%2C%20bottarga%20e%20limone.html',
  'Nuove%20ricette/Dolci%20e%20torte/Castagnaccio.html',
  'Nuove%20ricette/Dolci%20e%20torte/Churros%20con%20zucchero%20e%20cannella.html',
  'Nuove%20ricette/Dolci%20e%20torte/Dolci%20e%20torte.html',
  'Nuove%20ricette/Dolci%20e%20torte/Torta%20di%20ricotta%20e%20cioccolato%20Ovomaltina.html',
  'Nuove%20ricette/Nuove%20ricette.html',
  'Nuove%20ricette/Primi%20piatti/Pasta%20gratinata%20al%20forno.html',
  'Nuove%20ricette/Primi%20piatti/Primi%20piatti.html',
  'Nuove%20ricette/Primi%20piatti/Risotto%20alla%20crema%20di%20cavolfiore%20con%20il%20fondo%20del%20pollo%20marinato.html',
  'Nuove%20ricette/Primi%20piatti/Risotto%20con%20peperoni%2C%20scamorza%20e%20speck.html',
  'Nuove%20ricette/Secondi%20piatti/Pollo%20al%20limone%20con%20piselli%20e%20pancetta%20croccante.html',
  'Nuove%20ricette/Secondi%20piatti/Pollo%20marinato%20al%20forno%20con%20soia%2C%20miele%2C%20paprika%20e%20limone.html',
  'Nuove%20ricette/Secondi%20piatti/R%C3%B6sti%20al%20forno%20con%20uovo%20all%27occhio%20di%20bue%20e%20pancetta.html',
  'Nuove%20ricette/Secondi%20piatti/Secondi%20piatti.html',
  'Nuove%20ricette/Secondi%20piatti/Straccetti%20di%20pollo%20e%20cavolo%20saltati%20alla%20cinese.html',
  'Nuove%20ricette/Zuppe/Zuppe.html',
  'Piatti%20della%20casa/Antipasti/Antipasti.html',
  'Piatti%20della%20casa/Antipasti/Carpaccio%20di%20zucchine%20marinate%20con%20limone%20e%20Parmigiano.html',
  'Piatti%20della%20casa/Antipasti/Guacamole%20su%20pane%20tostato.html',
  'Piatti%20della%20casa/Antipasti/Yogurt%20al%20curry%20con%20cetrioli%20e%20carote.html',
  'Piatti%20della%20casa/Contorni/Contorni.html',
  'Piatti%20della%20casa/Contorni/Patate%20al%20forno%20al%20vapore.html',
  'Piatti%20della%20casa/Dolci%20e%20torte/Dolci%20e%20torte.html',
  'Piatti%20della%20casa/Dolci%20e%20torte/Torta%20di%20carote%20con%20yogurt.html',
  'Piatti%20della%20casa/Piatti%20della%20casa.html',
  'Piatti%20della%20casa/Primi%20piatti/Amatriciana.html',
  'Piatti%20della%20casa/Primi%20piatti/Pasta%20al%20fumetto%20di%20carapaci%20con%20pomodorini.html',
  'Piatti%20della%20casa/Primi%20piatti/Pasta%20al%20pomodoro%20Terazzi.html',
  'Piatti%20della%20casa/Primi%20piatti/Pasta%20con%20puntarelle%20e%20alici.html',
  'Piatti%20della%20casa/Primi%20piatti/Pasta%20con%20zucca%20e%20salsiccia.html',
  'Piatti%20della%20casa/Primi%20piatti/Pasta%20ricotta%20e%20limone.html',
  'Piatti%20della%20casa/Primi%20piatti/Pizzoccheri%20gratinati%20con%20cavolo%20cappuccio%2C%20patate%20e%20scamorza.html',
  'Piatti%20della%20casa/Primi%20piatti/Primi%20piatti.html',
  'Piatti%20della%20casa/Primi%20piatti/Risotto%20al%20pesce%20persico.html',
  'Piatti%20della%20casa/Primi%20piatti/Spaghetti%20con%20olive%2C%20acciughe%20e%20pomodoro.html',
  'Piatti%20della%20casa/Primi%20piatti/Trofie%20al%20pesto%20con%20patate%20e%20fagiolini.html',
  'Piatti%20della%20casa/Secondi%20piatti/Orecchia%20di%20elefante%20nel%20burro%20chiarificato.html',
  'Piatti%20della%20casa/Secondi%20piatti/Pollo%20al%20limone%20con%20piselli%20al%20burro.html',
  'Piatti%20della%20casa/Secondi%20piatti/Salmone%20e%20zucchine%20al%20vapore%20con%20burro%20e%20limone.html',
  'Piatti%20della%20casa/Secondi%20piatti/Salsiccia%20e%20cavolo%20cappuccio%20stufati.html',
  'Piatti%20della%20casa/Secondi%20piatti/Secondi%20piatti.html',
  'Piatti%20della%20casa/Torte%20salate%20e%20schiacciate/Schiacciata%20veloce%20alle%20zucchine.html',
  'Piatti%20della%20casa/Torte%20salate%20e%20schiacciate/Torte%20salate%20e%20schiacciate.html',
  'Piatti%20della%20casa/Zuppe/Minestra%20di%20cavolo%20cappuccio%20e%20fagioli%20con%20pancetta.html',
  'Piatti%20della%20casa/Zuppe/Minestrone%20di%20verdure%20con%20pasta.html',
  'Piatti%20della%20casa/Zuppe/Zuppa%20di%20cipolle%20gratinata.html',
  'Piatti%20della%20casa/Zuppe/Zuppe.html'
];

self.addEventListener('install', e => {
  // una pagina che non si scarica non blocca le altre
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(GUSCIO.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // cache: 'no-cache' = chiede sempre a GitHub se c'e' una versione nuova (GitHub direbbe al telefono di tenersi la copia 10 minuti)
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (r.ok && !url.pathname.endsWith('dati.json')) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
