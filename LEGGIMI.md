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
  l'11/12/2026): `app_mancanti.py` fa commit + push da solo. **Dal 12/12/2026 pubblica anche il Lenovo, ma solo
  quando si rigenera il sito** (vedi sezione sotto), non a intervalli. Dal portatile i dati si rifanno solo in
  locale.
- **Ingrediente senza reparto** → finisce in «Altro» e lo script lo dice: aggiungerne la radice in `REPARTI`
  dentro `app_mancanti.py`.
- **Modifiche all'app (index.html):** alzare insieme `VERSIONE` in index.html, `versione.txt` e `CACHE` in sw.js.
  Serve perché GitHub fa tenere ai telefoni la copia per 10 minuti: la pagina legge `versione.txt` (mai in cache)
  e, se è cambiato, svuota le copie e si ricarica da sola. I soli dati non ne hanno bisogno.
- Prova in locale: `python -m http.server 8765 --directory "App mancanti"` e Chrome su 127.0.0.1:8765.
- Copiando la Cucina su Drive escludere la cartella `.git` di `App mancanti` (robocopy `/XD .git`).

## Pubblicazione dal Lenovo (dal 12/12/2026, LENOVO-EMANUELE, sempre acceso)
Voluta da Emanuele: non deve più accendere il fisso grande per vedere l'app aggiornata. **Si pubblica solo quando
si aggiorna la spesa e si rigenera il sito** (anche chiedendolo dall'iPhone), non a intervalli («ogni 10 minuti è
assurdo»: la prima versione con attività pianificata ogni 10 minuti è stata scartata e rimossa il 12/12/2026).
- **Come funziona:** `Cucina\app_mancanti.py` parte da solo alla fine di `genera_sito.py`; se trova il clone git in
  `C:\git\cucina-cosa-manca` ci copia i file dell'app, fa commit e push. A fine corsa scrive «pubblicata online» o
  «online gia' aggiornata». Dopo ogni aggiornamento della spesa Claude controlla che dica «pubblicata online»; se no
  lo dice a Emanuele.
- **Clone git (solo appoggio, fuori da Drive):** `C:\git\cucina-cosa-manca` sul Lenovo. Su Drive non ci deve mai
  essere `.git`.
- **Non si usano più** (restano su disco, ignorarli): `C:\Lenovo-git\pubblica-cosa-manca.ps1`, il suo diario
  `pubblica-cosa-manca.log` e `avvia-pubblica-nascosto.vbs`. L'attività `Cucina-PubblicaCosaManca` è stata eliminata.
- **Accesso GitHub:** GitHub CLI (`gh`) installata con winget; login fatto da Emanuele con il codice di 8 caratteri su
  github.com/login/device (account Emanu926), poi `gh auth setup-git`. Mai la finestra di Git Credential Manager (in
  remoto si blocca). Se il push fallisce con «could not read Username» il login è scaduto: rifare
  `gh auth login --web` + `gh auth setup-git`.
- **Prova del 12/12/2026:** `python app_mancanti.py` dalla cartella Cucina su Drive → «pubblicata online»; il campo
  `aggiornato` online coincideva con quello di `dati.json` su Drive.

## Storia (11/12/2026, tutto in una sera)
1. Prima versione: per reparto / più utili / piatto per piatto; cerchio = presa, × = nascondi.
2. Emanuele: «se per una ricetta mancano più cose devo capirlo subito» → segni ✓ / +N e riquadro del piatto.
3. Pubblicata: installati git e gh (winget), login GitHub fatto da Emanuele, repository e Pages creati.
4. Emanuele: «quello che spunto va in fondo e non lo trovo più» → niente si sposta, tocco sulla riga = riquadro.
5. Il telefono teneva la versione vecchia → controllo automatico della versione; link con `?v=4` mandato per mail.
   «Aggiornato alle 19:11» era la data dei dati, letta come data dell'app → ora «Dispensa aggiornata… app versione N».
6. Tolto «Non mi interessa» (le cose che non interessano non si spuntano); aggiunto «Manda o salva».
7. Emanuele vuole vederle prima di mandarle → pagina di riepilogo con «Torna alla lista».
