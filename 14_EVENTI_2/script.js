// Eventi più comuni

/*
Evento	Si scatena quando...	Usato su
click	l'utente clicca	bottoni, link, qualsiasi elemento
dblclick	l'utente fa doppio click	qualsiasi elemento
input	il valore di un input cambia (in tempo reale)	<input>, <textarea>
change	il valore cambia (al blur/conferma)	<input>, <select>
submit	un form viene inviato	<form>
keydown	un tasto viene premuto	<input>, document
keyup	un tasto viene rilasciato	<input>, document
mouseover	il mouse entra nell'elemento	qualsiasi elemento
mouseout	il mouse esce dall'elemento	qualsiasi elemento
focus	l'elemento ottiene il focus	<input>, <textarea>
blur	l'elemento perde il focus	<input>, <textarea>
scroll	la pagina o un elemento viene scrollato	window, contenitori
DOMContentLoaded	il DOM è stato costruito (HTML caricato)	document
load	tutta la pagina è caricata (immagini incluse)	window

*/

// =============================================================
// preventDefault() — bloccare il comportamento predefinito
// =============================================================
// Ogni elemento HTML ha comportamenti "di default" del browser.
// Ad esempio: un link naviga, un form invia una richiesta HTTP.
// event.preventDefault() dice al browser: "non fare quello
// che faresti normalmente, lo gestisco io con JavaScript".
// USO PRATICO: validare un form prima di inviarlo, creare
// link che aprono un modal invece di navigare, ecc.

// Impedire a un link di navigare
// querySelector("a") seleziona il primo tag <a> nella pagina
const link = document.querySelector("a");
link.addEventListener("click", (event) => {
    // 'event' è l'oggetto che descrive l'evento avvenuto:
    // chi l'ha scatenato, dove, quando, con quali coordinate, ecc.
    event.preventDefault(); // blocca la navigazione del link
    console.log("Link cliccato ma non naviga!");
});

// Impedire l'invio di un form (per gestirlo con JavaScript)
// querySelector("#form-contatto") seleziona l'elemento con id="form-contatto"
const form = document.querySelector("#form-contatto");
form.addEventListener("submit", (event) => {
    event.preventDefault(); // blocca l'invio HTTP tradizionale del form

    // .value legge il testo attualmente scritto nell'input
    const nome = document.querySelector("#nome").value;
    const email = document.querySelector("#email").value;

    // Template literal (backtick `): permette di inserire variabili
    // dentro una stringa con la sintassi ${variabile}
    console.log(`Nome: ${nome}, Email: ${email}`);
    // Qui potrei validare e poi inviare con fetch() (lo vedremo!)
});

// =============================================================
// DOMContentLoaded — aspettare che la pagina sia pronta
// =============================================================
// Il browser legge l'HTML dall'alto verso il basso.
// Se lo script è nel <head>, viene eseguito PRIMA che il browser
// abbia costruito gli elementi HTML → querySelector restituisce null.
// Soluzione: aspettare che il DOM sia completamente costruito.

// ⚠️ Se lo script è caricato prima del body:
const titolo = document.querySelector("#titolo"); // null! Non esiste ancora!

// ✅ Soluzione 1: mettere lo script alla fine del <body> (consigliato)
// Così tutto l'HTML è già stato letto quando lo script viene eseguito.
// <script src="script.js"></script> prima di </body>

// ✅ Soluzione 2: aspettare il DOMContentLoaded
// L'evento DOMContentLoaded si scatena quando il browser ha finito
// di leggere e costruire tutto l'HTML (ma prima che immagini e CSS
// siano caricati — per quello c'è l'evento 'load').
document.addEventListener("DOMContentLoaded", () => {
    const titolo = document.querySelector("#titolo"); // Ora funziona!
});

// ✅ Soluzione 3: usare l'attributo defer
// 'defer' nel tag <script> dice al browser: scarica il file JS
// in parallelo mentre legge l'HTML, ma eseguilo solo alla fine.
// Risultato equivalente alla soluzione 2, ma più pulito.
// <script src="script.js" defer></script> nel <head>

