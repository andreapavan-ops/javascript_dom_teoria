// ============================================================
//  MANIPOLARE LE CLASSI CSS CON classList
// ============================================================
//
//  classList è una proprietà del DOM che restituisce un oggetto
//  DOMTokenList contenente tutte le classi CSS di un elemento.
//
//  Perché usare classList invece di setAttribute("class", ...)?
//  → classList lavora sulle singole classi senza toccare le altre.
//  → setAttribute("class", "nuova") sovrascrive TUTTE le classi esistenti.
//  → classList.add("nuova") aggiunge solo quella, le altre restano intatte.
//
//  Metodi principali:
//    .add(classe)             → aggiunge una classe
//    .remove(classe)          → rimuove una classe
//    .toggle(classe)          → aggiunge se non c'è, rimuove se c'è
//    .contains(classe)        → controlla se la classe è presente (true/false)
//    .replace(vecchia, nuova) → sostituisce una classe con un'altra
// ============================================================


// -----------------------------------------------------------
//  SELEZIONARE L'ELEMENTO
// -----------------------------------------------------------
//  Prendiamo l'<h1 id="titolo-principale"> dal nostro HTML.
//
//  ⚠️  La costante è OBBLIGATORIA prima di usare "titolo".
//  Senza questa riga, qualsiasi uso di titolo.classList
//  darebbe: ReferenceError: titolo is not defined
//
//  Alternativa inline (senza variabile):
//  document.querySelector("#titolo-principale").classList.add("attivo");
//  → Funziona, ma se usi l'elemento più volte è meglio salvarlo
//    in una costante: eviti di interrogare il DOM ogni volta
//    (più performante) e il codice è più leggibile.
// -----------------------------------------------------------
const titolo = document.querySelector("#titolo-principale");


// -----------------------------------------------------------
//  1. classList.add() — AGGIUNGERE una classe
// -----------------------------------------------------------
//  Aggiunge la classe specificata all'elemento.
//  Se la classe era già presente, non fa nulla (niente duplicati).
//
//  Uso pratico: evidenziare un elemento, attivare uno stile,
//  mostrare un messaggio di errore, animare un elemento.
// -----------------------------------------------------------
titolo.classList.add("evidenziato");
//  Prima:  <h1 id="titolo-principale">
//  Dopo:   <h1 id="titolo-principale" class="evidenziato">
//  Il CSS .evidenziato { background-color: yellow } entra in gioco.


// -----------------------------------------------------------
//  2. classList.remove() — RIMUOVERE una classe
// -----------------------------------------------------------
//  Rimuove la classe specificata dall'elemento.
//  Se la classe non c'era, non genera errori: non fa nulla.
//
//  Uso pratico: togliere uno stato attivo, nascondere un errore,
//  resettare uno stile temporaneo.
// -----------------------------------------------------------
titolo.classList.remove("evidenziato");
//  Dopo:   <h1 id="titolo-principale" class="">
//  Il titolo torna al suo aspetto originale.
//
//  ⚠️  ATTENZIONE — esecuzione sequenziale:
//  Questo file esegue tutto dall'alto in basso al caricamento.
//  Quindi: add (riga 39) → remove (riga 54) → toggle (riga 69)
//  Il toggle alla riga 69 trova la classe ASSENTE e la RIAGGUNGE.
//  Risultato finale: il titolo è ancora giallo.
//  In un caso reale ogni operazione starebbe dentro un evento (click, ecc.).


// -----------------------------------------------------------
//  3. classList.toggle() — ALTERNARE una classe (on/off)
// -----------------------------------------------------------
//  Controlla se la classe è presente:
//    → Se NON c'è → la AGGIUNGE  (restituisce true)
//    → Se c'è già → la RIMUOVE   (restituisce false)
//
//  È il metodo più usato per interazioni utente:
//  menu hamburger, dark mode, accordion, tab attivo, ecc.
// -----------------------------------------------------------
titolo.classList.toggle("evidenziato");
//  1° click: aggiunge "evidenziato"  → titolo evidenziato
//  2° click: rimuove "evidenziato"   → titolo normale
//  3° click: aggiunge di nuovo...    → e così via


/*
toggle funziona come un interruttore on/off:

se la classe non c'è → la aggiunge
se la classe c'è già → la rimuove
Nel tuo caso:

riga 39: add → classe presente
riga 54: remove → classe assente
riga 69: toggle → classe assente, quindi la aggiunge → titolo giallo
L'utilizzo pratico è nei click button, non eseguito subito come nel tuo file:


bottone.addEventListener("click", () => {
    titolo.classList.toggle("evidenziato");
    // primo click  → aggiunge
    // secondo click → rimuove
    // terzo click  → aggiunge
    // ...
});
*/


// -----------------------------------------------------------
//  4. classList.contains() — VERIFICARE se una classe è presente
// -----------------------------------------------------------
//  Restituisce true se l'elemento ha quella classe, false se no.
//
//  Uso pratico: fare controlli prima di agire, per evitare
//  di aggiungere una classe che già c'è o rimuoverne una assente.
// -----------------------------------------------------------
console.log(titolo.classList.contains("evidenziato"));
//  → true  se il titolo ha la classe "evidenziato"
//  → false se non ce l'ha
//
//  Esempio condizionale:
//  if (titolo.classList.contains("evidenziato")) {
//      console.log("Il titolo è evidenziato");
//  }


// -----------------------------------------------------------
//  5. classList.add() con PIÙ CLASSI insieme
// -----------------------------------------------------------
//  Puoi passare più classi come argomenti separati da virgola.
//  Vengono aggiunte tutte in una sola riga.
// -----------------------------------------------------------
titolo.classList.add("grande", "rosso", "grassetto");
//  Aggiunge tre classi contemporaneamente:
//  <h1 class="grande rosso grassetto">
//
//  ⚠️  Se nel CSS non esistono le regole .grande, .rosso, .grassetto
//  non cambia nulla visivamente — le classi vengono aggiunte al DOM
//  ma il browser non sa cosa farci senza stili corrispondenti.


// -----------------------------------------------------------
//  6. classList.replace() — SOSTITUIRE una classe con un'altra
// -----------------------------------------------------------
//  Primo argomento: la classe da rimuovere.
//  Secondo argomento: la classe da aggiungere al suo posto.
//  Se la classe da rimuovere non esiste, non fa nulla.
//
//  Uso pratico: cambiare stato (es. "in-corso" → "completato",
//  "errore" → "successo", "rosso" → "verde").
// -----------------------------------------------------------
titolo.classList.replace("rosso", "blu");
//  Prima:  class="grande rosso grassetto"
//  Dopo:   class="grande blu grassetto"
//  Solo "rosso" viene sostituito, le altre classi restano.


// ============================================================
//  ESEMPIO PRATICO — DARK MODE con toggle
// ============================================================
//
//  Questo è uno degli usi più comuni di classList.toggle().
//  L'idea è semplice:
//    1. Definisci nel CSS due stati: normale e .dark
//    2. Con un click aggiungi/rimuovi la classe "dark" al body
//    3. Il browser applica automaticamente gli stili corretti
//
//  Il CSS può stare in un file .css separato — qui è mostrato
//  come commento solo per capire la struttura completa.
// ============================================================


// Nel CSS:
//    body { background: white; color: black; transition: all 0.3s; }
//    body.dark { background: #1a1a2e; color: #e0e0e0; }

//  transition: all 0.3s → rende il cambio graduale (animazione 0.3 secondi)
//  body.dark viene applicato solo quando il body ha la classe "dark"


// -----------------------------------------------------------
//  Nel JavaScript
// -----------------------------------------------------------
//  document.getElementById è equivalente a querySelector("#btn-tema"),
//  ma leggermente più veloce per selezionare per id.
// -----------------------------------------------------------
const btnTema = document.getElementById("btn-tema");

btnTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
//  Ad ogni click sul bottone:
//    → Se body NON ha "dark" → la aggiunge  → dark mode ON
//    → Se body ha "dark"     → la rimuove   → dark mode OFF
//
//  Con una sola riga di codice gestiamo l'intero sistema di tema.
//  Nessun if/else, nessuna variabile di stato: toggle fa tutto da solo.
