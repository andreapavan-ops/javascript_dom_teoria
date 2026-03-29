// ============================================================
// EVENTI IN JAVASCRIPT — CONCETTI BASE
// ============================================================
// Un "evento" è qualsiasi cosa accade nel browser: un click,
// una tastiera premuta, un movimento del mouse, il caricamento
// della pagina, ecc.
// JavaScript ci permette di ASCOLTARE questi eventi e reagire
// eseguendo una funzione (chiamata "handler" o "callback").
// ============================================================


// ------------------------------------------------------------
// addEventListener() — il modo corretto per gestire gli eventi
// ------------------------------------------------------------
// Sintassi:
//   elemento.addEventListener("tipo-evento", funzione)
//
// - "tipo-evento": stringa che indica quale evento ascoltare
//                  (es. "click", "keydown", "mouseover"...)
// - funzione: la callback eseguita quando l'evento scatta
// ------------------------------------------------------------

// document.querySelector() cerca nel DOM (la struttura HTML) il primo
// elemento che corrisponde al selettore CSS passato come argomento.
// Qui seleziona l'elemento con id="btn-invia"
const bottone = document.querySelector("#btn-invia");

// addEventListener aggiunge un "ascoltatore" al bottone.
// Quando l'utente clicca sul bottone, viene eseguita la funzione anonima.
bottone.addEventListener("click", function() {
    console.log("Bottone cliccato!");
});

// La stessa cosa con arrow function (sintassi più moderna e compatta).
// Le arrow function non hanno il proprio "this", ma per gli handler
// semplici funzionano esattamente allo stesso modo.
bottone.addEventListener("click", () => {
    console.log("Bottone cliccato!");
});


// ------------------------------------------------------------
// ❌ Mai usare gli attributi HTML per gli eventi (onclick=...)
// ------------------------------------------------------------
// Il motivo: mescola HTML e JavaScript, rende il codice difficile
// da mantenere e non permette di rimuovere facilmente il listener.

// ❌ SBAGLIATO: evento inline nell'HTML
// <button onclick="saluta()">Cliccami</button>

// ✅ CORRETTO: il bottone è "pulito" nell'HTML, l'evento
// viene aggiunto separatamente dal JavaScript
// <button id="btn-saluto">Cliccami</button>
// document.querySelector("#btn-saluto").addEventListener("click", saluta);


// ------------------------------------------------------------
// L'oggetto Event — informazioni sull'evento scattato
// ------------------------------------------------------------
// Ogni volta che un evento si scatena, JavaScript crea automaticamente
// un oggetto "Event" e lo passa come argomento alla funzione callback.
// Questo oggetto contiene molte proprietà utili:
// ------------------------------------------------------------

bottone.addEventListener("click", function(event) {
    // event.type → stringa con il tipo di evento scattato
    console.log(event.type);        // "click"

    // event.target → l'elemento HTML che ha generato l'evento
    // (es. il bottone che l'utente ha cliccato)
    console.log(event.target);

    // event.currentTarget → l'elemento su cui è stato registrato
    // il listener (può differire da target nel caso di event bubbling)
    console.log(event.currentTarget);

    // event.clientX / clientY → coordinate del cursore al momento
    // del click, in pixel rispetto alla finestra del browser
    console.log(event.clientX);
    console.log(event.clientY);

    // event.timeStamp → millisecondi da quando la pagina è stata
    // caricata fino al momento in cui l'evento è scattato
    console.log(event.timeStamp);
});
