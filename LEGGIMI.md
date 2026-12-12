# App "Cosa manca" (Terazzi's Kitchen)

Creata l'11/12/2026 sul fisso grande (DT-MATTEO), voluta da Emanuele. **Online, versione 7.**
Indirizzo: **https://emanu926.github.io/cucina-cosa-manca/** (repository pubblico Emanu926/cucina-cosa-manca, GitHub Pages).

## Cos'è
App per il telefono (pagina web installabile, come le app delle vacanze) con le cose che **mancano in casa per fare
i Piatti della casa**, divise per reparto. Non è la lista della spesa: è l'elenco a cui fare attenzione quando si fa
la spesa.

## Come si usa (versione 7)
- In alto: data della dispensa + «app versione N»; pulsanti «Piatti della casa» / «+ Nuove ricette» (in verde).
- In basso tre viste: **Per reparto** (reparti apribili, col numero di cose da prendere), **Più utili** (prima le
  cose che servono a più piatti), **Piatto per piatto** (cosa manca a ogni piatto; quelli che si fanno già).
- Sotto ogni cosa, i piatti a cui serve con un segno: **✓ verde** = basta questa per farlo; **+N arancione** =
  mancano altre N cose.
- **Tocco in qualunque punto della riga** → riquadro dal basso: per quali piatti serve e cos'altro manca per
  ciascuno; pulsanti «Presa ✓» (o «Togli la spunta») e «Chiudi». Le cose prese **restano al loro posto**
  (grigie, barrate).
- Nella vista Piatto per piatto, tocco su un piatto → riquadro con tutto ciò che gli manca, da spuntare
  («Spunta tutto»).
- Appena c'è una spunta compare il pulsante verde **«Vedi le spuntate (N)»** → **pagina di riepilogo**:
  «← Torna alla lista» in alto, elenco per reparto con i piatti, in basso **«Manda o salva»** (menu Condividi
  dell'iPhone: WhatsApp, Note, Mail, File; senza menu: copia negli appunti).
- Spunte salvate sul telefono; si azzerano da sole quando cambiano i dati (dopo la spesa, aggiornata la dispensa).
- Funziona anche senza segnale (ultima copia).

## Come si aggiorna
- **Dati:** `Cucina\app_mancanti.py` (stesso confronto ricette/dispensa di `mancanti.py`) scrive `dati.json`.
  Parte da solo alla fine di `genera_sito.py`. Se il contenuto non cambia, la data resta quella vecchia.
- **Pubblicazione dal fisso grande** (lì ci sono git, GitHub CLI e il login di Emanuele, fatto
  l'11/12/2026): `app_mancanti.py` fa commit + push da solo, quando il PC è acceso. **Dal 12/12/2026 pubblica
  anche il Lenovo, ogni 10 minuti** (vedi sezione sotto). Dal portatile i dati si rifanno solo in locale e
  vengono pubblicati dal Lenovo.
- **Ingrediente senza reparto** → finisce in «Altro» e lo script lo dice: aggiungerne la radice in `REPARTI`
  dentro `app_mancanti.py`.
- **Modifiche all'app (index.html):** alzare insieme `VERSIONE` in index.html, `versione.txt` e `CACHE` in sw.js.
  Serve perché GitHub fa tenere ai telefoni la copia per 10 minuti: la pagina legge `versione.txt` (mai in cache)
  e, se è cambiato, svuota le copie e si ricarica da sola. I soli dati non ne hanno bisogno.
- Prova in locale: `python -m http.server 8765 --directory "App mancanti"` e Chrome su 127.0.0.1:8765.
- Copiando la Cucina su Drive escludere la cartella `.git` di `App mancanti` (robocopy `/XD .git`).

## Pubblicazione dal Lenovo (dal 12/12/2026, LENOVO-EMANUELE, sempre acceso)
Voluta da Emanuele: non deve più accendere il fisso grande per vedere l'app aggiornata.
- **Clone git (solo appoggio, fuori da Drive):** `C:\Lenovo-git\cucina-cosa-manca`. La verità resta questa
  cartella di Drive; il clone viene riallineato a GitHub a ogni giro (`fetch` + `reset --hard origin/main`).
- **Script:** `C:\Lenovo-git\pubblica-cosa-manca.ps1`. Copia da Drive solo i 9 file dell'app (dati.json,
  index.html, sw.js, manifest.webmanifest, versione.txt, 3 icone, LEGGIMI.md); se git vede differenze fa commit
  «Aggiornamento dati <data ora> (Lenovo)» e push, altrimenti non fa niente. Non pubblica se dati.json su Drive non
  è un JSON valido (sincronizzazione a metà). Se il push è rifiutato (il fisso grande ha pubblicato nel
  frattempo) rifà fetch + reset + copia e riprova una volta. Non modifica nulla su Drive.
- **Attività pianificata:** `Cucina-PubblicaCosaManca`, ogni 10 minuti, nascosta (lanciatore
  `C:\Lenovo-git\avvia-pubblica-nascosto.vbs`), utente interattivo come le altre attività del Lenovo.
- **Diario:** `C:\Lenovo-git\pubblica-cosa-manca.log` (ultime 500 righe, una riga per giro: «pubblicato»,
  «niente da pubblicare» o «ERRORE …»).
- **Accesso GitHub:** GitHub CLI (`gh`) installata con winget, login fatto da Emanuele con codice su
  github.com/login/device (account Emanu926); git usa quel login (`gh auth setup-git`). Se un giorno nel diario
  compare «could not read Username» il login è scaduto: rifare `gh auth login --web`.
- **Prova del 12/12/2026:** pubblicato; il campo `aggiornato` online coincideva con quello di Drive.

## Storia (11/12/2026, tutto in una sera)
1. Prima versione: per reparto / più utili / piatto per piatto; cerchio = presa, × = nascondi.
2. Emanuele: «se per una ricetta mancano più cose devo capirlo subito» → segni ✓ / +N e riquadro del piatto.
3. Pubblicata: installati git e gh (winget), login GitHub fatto da Emanuele, repository e Pages creati.
4. Emanuele: «quello che spunto va in fondo e non lo trovo più» → niente si sposta, tocco sulla riga = riquadro.
5. Il telefono teneva la versione vecchia → controllo automatico della versione; link con `?v=4` mandato per mail.
   «Aggiornato alle 19:11» era la data dei dati, letta come data dell'app → ora «Dispensa aggiornata… app versione N».
6. Tolto «Non mi interessa» (le cose che non interessano non si spuntano); aggiunto «Manda o salva».
7. Emanuele vuole vederle prima di mandarle → pagina di riepilogo con «Torna alla lista».
