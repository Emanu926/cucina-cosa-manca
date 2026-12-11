# App "Cosa manca" (Terazzi's Kitchen)

Creata l'11/12/2026 sul fisso grande (DT-MATTEO), voluta da Emanuele.

## Cos'è
Un'app per il telefono (pagina web installabile, come le app delle vacanze) con le cose che **mancano in casa per fare
i Piatti della casa**, divise per reparto del supermercato. Non è la lista della spesa: è l'elenco a cui fare
attenzione quando si fa la spesa.

- **Per reparto**: frutta e verdura, carne e salumi, pesce, latticini e uova, pane/pasta/riso, dispensa, (altro),
  "non si comprano" in grigio (avanzi, ragù della cliente). Ogni reparto si apre e si chiude.
- **Più utili**: in cima le cose che servono a più piatti.
- **Piatto per piatto**: cosa manca per ogni piatto, e quali si fanno già.
- In alto: "Piatti della casa" oppure "+ Nuove ricette" (le nuove in verde).
- Tocco sul cerchio = preso (le spunte si azzerano da sole quando arrivano dati nuovi); × = nascondi (si
  ripristina dal riquadro "Nascosti" in fondo). Tutto resta salvato sul telefono.
- Funziona anche senza segnale (mostra l'ultima copia).
- **Accanto a ogni piatto (11/12/2026, chiesto da Emanuele):** ✓ verde = basta questa cosa per farlo; «+N» arancione =
  mancano altre N cose. Toccando il piatto si apre una finestrella con tutto ciò che manca per quel piatto, da spuntare
  (anche «Spunta tutto»). I segni tengono conto di quello che si è già spuntato.

## Come si aggiorna
- `Cucina\app_mancanti.py` calcola i dati (stesso confronto ricette/dispensa della Lista della spesa, `mancanti.py`)
  e scrive `App mancanti\dati.json`. Parte da solo alla fine di `genera_sito.py`.
- Se il contenuto non cambia, la data resta quella vecchia (le spunte sul telefono non si perdono).
- Un ingrediente nuovo senza reparto finisce in "Altro" e lo script lo dice: aggiungerne la radice in
  `REPARTI` dentro `app_mancanti.py`.
- Se la cartella `App mancanti` è un repository git collegato a GitHub e git c'è sul PC, `app_mancanti.py`
  fa da solo commit + push: l'app online si aggiorna senza fare nulla.

## Stato (11/12/2026, sera): ONLINE
- Indirizzo: **https://emanu926.github.io/cucina-cosa-manca/** (repository pubblico Emanu926/cucina-cosa-manca, GitHub Pages).
- Sul fisso grande ora ci sono git e GitHub CLI, con il login di Emanuele fatto: ogni `genera_sito.py` su questo PC
  pubblica da solo i dati nuovi. Dagli altri PC i dati si rifanno solo in locale (lì la cartella non è collegata).
- Copiando la Cucina su Drive escludere la cartella `.git` di `App mancanti` (robocopy `/XD .git`).

## Storia (prima della pubblicazione)
- App fatta e provata in locale (Chrome): tre viste, spunte, nascondi, nessun errore.
- **NON ancora online.** Sul fisso grande mancano git e GitHub CLI. Serve UNA volta Emanuele per il
  login GitHub. Due strade:
  1. **Fisso grande:** installare git e gh (`winget install Git.Git GitHub.cli`), poi Emanuele digita
     `! gh auth login`; poi Claude crea il repository `cucina-cosa-manca` (come vacanze-weekend-ancona),
     attiva GitHub Pages e collega la cartella. Indirizzo previsto: emanu926.github.io/cucina-cosa-manca/
  2. **Portatile** (git e account GitHub già pronti per le app vacanze): copiare la cartella da Drive e
     pubblicarla da lì. Però l'aggiornamento automatico funzionerebbe solo dal PC dove c'è il repository.
- Dopo la pubblicazione: su iPhone, Safari → indirizzo → Condividi → "Aggiungi a schermata Home".

## 11/12/2026 - cambiato su richiesta di Emanuele
Le cose prese NON si spostano più in fondo (restano al loro posto, grigie e barrate). Toccando qualunque punto di una riga si apre il pop-up dell'ingrediente: per quali piatti serve e cos'altro manca per ciascuno, con i pulsanti «Presa ✓» / «Togli la spunta», «Non mi interessa» / «Rimetti in lista», «Chiudi». Tolta la × dalla riga. Il pop-up del piatto resta nella vista «Piatto per piatto».

## Aggiornamenti dell'app sul telefono (11/12/2026)
GitHub Pages fa tenere ai telefoni la copia per 10 minuti: per questo la pagina controlla `versione.txt` (mai in cache) e, se il numero è diverso da `VERSIONE` in index.html, svuota le copie e si ricarica. **A ogni modifica dell'app: aumentare insieme `VERSIONE` in index.html, `versione.txt` e `CACHE` in sw.js.** I soli dati (dati.json) non ne hanno bisogno.

## Versione 6 (11/12/2026)
Tolto «Non mi interessa» (Emanuele: le cose che non interessano semplicemente non si spuntano). Pulsante verde in basso «Manda o salva le spuntate (N)»: apre il menu Condividi del telefono (WhatsApp, Note, Mail, File...) con l'elenco delle cose spuntate divise per reparto, ognuna con i piatti a cui serve. Senza menu Condividi: copia negli appunti.

## Versione 7 (11/12/2026)
Il pulsante verde ora dice «Vedi le spuntate (N)» e apre una PAGINA di riepilogo (richiesta di Emanuele: vederle prima di mandarle): elenco per reparto con i piatti, pulsante «← Torna alla lista» in alto, e in basso il pulsante verde «Manda o salva» (menu Condividi del telefono).
