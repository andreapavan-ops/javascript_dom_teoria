// =============================================================
// EVENT DELEGATION — Delegazione degli eventi
// =============================================================
// Problema: se hai una lista di elementi e vuoi reagire al click
// su ciascuno, potresti mettere un listener su OGNI elemento.
// Ma questo è inefficiente: crea tanti oggetti in memoria quanti
// sono gli elementi, e non funziona per elementi aggiunti dopo.
// La soluzione è la EVENT DELEGATION: metti UN SOLO listener
// sul GENITORE e intercetti gli eventi dei figli tramite bubbling.
// (Il bubbling è il meccanismo per cui un evento "risale" dal
//  figlio cliccato fino alla radice del DOM.)
// =============================================================


// ❌ APPROCCIO INEFFICIENTE: un listener per ogni task
// ---------------------------------------------------------
// querySelectorAll() seleziona TUTTI gli elementi con classe "task"
// e restituisce una NodeList. forEach() itera su ciascuno.
// Per ogni elemento, viene registrato un listener separato:
// se hai 100 task → 100 listener in memoria.
document.querySelectorAll(".task").forEach(task => {
    // "click" è l'evento da ascoltare.
    // La funzione freccia () => {...} è il callback eseguito al click.
    task.addEventListener("click", () => {
        // classList.toggle("completato") aggiunge la classe se assente,
        // la rimuove se già presente. Utile per stati on/off.
        task.classList.toggle("completato");
    });
});
// ⚠️ LIMITE: se aggiungo un nuovo <li class="task"> con JavaScript
// DOPO questo punto, quel nuovo elemento NON avrà nessun listener!
// I listener sopra erano già stati assegnati agli elementi esistenti.


// ✅ APPROCCIO EFFICIENTE: Event Delegation
// ---------------------------------------------------------
// Un SOLO listener viene messo sul genitore (#lista-task).
// Quando l'utente clicca su un figlio, l'evento fa bubbling
// e arriva fino al genitore, che lo intercetta.
document.querySelector("#lista-task").addEventListener("click", (event) => {
    // event è l'oggetto Event creato automaticamente dal browser.
    // Contiene tutte le info sull'evento: tipo, posizione, ecc.

    // event.target è l'elemento DOM su cui l'utente ha CLICCATO,
    // cioè l'elemento "originale" dell'evento (può essere un figlio).
    // Controlla se l'elemento cliccato ha la classe "task":
    // serve per non reagire a click accidentali sul genitore stesso.
    if (event.target.classList.contains("task")) {

        // Aggiunge/rimuove la classe "completato" sull'elemento cliccato.
        event.target.classList.toggle("completato");
    }
});
// ✅ VANTAGGIO: questo listener è già pronto ad ascoltare anche i task
// aggiunti DINAMICAMENTE dopo, perché ascolta sul genitore che esiste
// sempre nel DOM. Non importa quando viene aggiunto il figlio.