// ╔══════════════════════════════════════════════════════════════════════════╗
// ║              TABELLA COMPARATIVA DEI SELETTORI DOM                      ║
// ╠═══════════════════════════════╦══════════════════╦══════╦═══════════════╣
// ║ Metodo                        ║ Restituisce      ║ Live ║ Esempio       ║
// ╠═══════════════════════════════╬══════════════════╬══════╬═══════════════╣
// ║ getElementById("id")          ║ 1 elem o null    ║  —   ║ ("titolo")    ║
// ║ querySelector("css")          ║ 1 elem o null    ║  No  ║ (".card")     ║
// ║ querySelectorAll("css")       ║ NodeList statica ║  No  ║ ("li.task")   ║
// ║ getElementsByClassName("c")   ║ HTMLCollection   ║  Sì  ║ ("attivo")    ║
// ║ getElementsByTagName("t")     ║ HTMLCollection   ║  Sì  ║ ("p")         ║
// ╚═══════════════════════════════╩══════════════════╩══════╩═══════════════╝
//
// LIVE = la collection si aggiorna da sola se il DOM cambia
// STATICA = snapshot al momento della chiamata, non cambia mai

// ─── getElementsByClassName ───────────────────────────────────────────────
// Restituisce una HTMLCollection LIVE di tutti gli elementi con classe "task"
// (senza punto! non è un selettore CSS, è solo il nome della classe)
const tasks = document.getElementsByClassName("task");
console.log(tasks);           // HTMLCollection(3) → stampa la collection live

// ─── getElementsByTagName ─────────────────────────────────────────────────
// Restituisce una HTMLCollection LIVE di tutti i tag <p>
const paragrafi = document.getElementsByTagName("p");
console.log(paragrafi);       // HTMLCollection(3)


// ─── Proprietà .length e comportamento LIVE ───────────────────────────────
// NOTA: tasks è già dichiarata sopra — questo snippet è separato
const tasks = document.getElementsByClassName("task");
console.log(tasks.length);   // 3 al momento della lettura

// Se aggiungo un elemento con classe "task" al DOM...
// tasks.length diventa automaticamente 4!
// La collection NON è uno snapshot: rispecchia sempre lo stato attuale del DOM.

// ─── querySelectorAll = NodeList STATICA ──────────────────────────────────
// Fa uno snapshot al momento della chiamata: non si aggiorna mai da sola
const tasks2 = document.querySelectorAll(".task");
// Se aggiungo un elemento, tasks2.length resta 3