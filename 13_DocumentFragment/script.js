// =============================================================
// DOCUMENTO FRAGMENT — Ottimizzazione delle operazioni sul DOM
// =============================================================
//
// Il browser ogni volta che modifichi il DOM (aggiungi/rimuovi elementi)
// ricalcola il layout della pagina (operazione chiamata "reflow" o "repaint").
// Se lo fai 100 volte in un loop → 100 ricalcoli → pagina lenta.
//
// DocumentFragment è un "contenitore invisibile" che:
//   - vive in memoria, NON è attaccato alla pagina
//   - ti permette di costruire strutture HTML senza toccare il DOM
//   - una volta pronto, si inserisce tutto in un colpo solo → 1 solo ricalcolo
// =============================================================


// ❌ APPROCCIO LENTO — 100 ridisegni della pagina
// -----------------------------------------------
// document.querySelector() cerca nel DOM l'elemento con id="lista-task"
// e lo assegna alla variabile lista (è un riferimento all'elemento HTML <ul> o <ol>)
const lista = document.querySelector("#lista-task");

for (let i = 0; i < 100; i++) {
    // document.createElement("li") crea un nuovo elemento <li> in memoria
    const li = document.createElement("li");

    // .textContent imposta il testo visibile dentro l'elemento
    // Template literal (`...`) permette di inserire variabili con ${...}
    li.textContent = `Task ${i + 1}`;

    // .appendChild() aggiunge l'elemento come ultimo figlio di "lista"
    // ⚠️ Problema: ogni chiamata modifica il DOM reale → il browser
    // ridisegna la pagina 100 volte → inefficiente!
    lista.appendChild(li);
}


// ✅ APPROCCIO VELOCE — 1 solo ridisegno con DocumentFragment
// ------------------------------------------------------------
// document.createDocumentFragment() crea un contenitore virtuale leggero.
// È simile a un documento HTML ma NON è visibile nella pagina.
// Usalo come "foglio di bozza" prima di incollare tutto nel DOM.
const fragment = document.createDocumentFragment();

for (let i = 0; i < 100; i++) {
    const li = document.createElement("li");
    li.textContent = `Task ${i + 1}`;

    // Aggiungiamo l'elemento al fragment (solo in memoria, non alla pagina)
    // → nessun ricalcolo del layout del browser a ogni iterazione
    fragment.appendChild(li);
}

// Ora inseriamo il fragment nella pagina: il browser ridisegna UNA SOLA VOLTA.
// Nota: dopo appendChild(fragment), il fragment si svuota automaticamente
// (gli elementi vengono "spostati" nel DOM, non copiati).
lista.appendChild(fragment);