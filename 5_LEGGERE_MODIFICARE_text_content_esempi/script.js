// document.querySelector() cerca nel DOM l'elemento che corrisponde
// al selettore CSS indicato (qui: l'elemento con id="titolo-principale").
// Restituisce il primo elemento trovato, oppure null se non esiste.
const titolo = document.querySelector("#titolo-principale");

// ── LEGGERE ──────────────────────────────────────────────────────────────────
// .textContent legge il testo contenuto nell'elemento (senza tag HTML).
// Esempio: se nell'HTML c'è <h1 id="titolo-principale">La mia pagina</h1>
// il valore restituito sarà la stringa "La mia pagina".
console.log(titolo.textContent);  // stampa: "La mia pagina"

// ── MODIFICARE ───────────────────────────────────────────────────────────────
// Assegnare un nuovo valore a .textContent sovrascrive il testo dell'elemento.
// Il browser aggiorna il DOM (e quindi la pagina visibile) ISTANTANEAMENTE,
// senza dover ricaricare la pagina.
titolo.textContent = "Nuovo titolo! grazie a titolo.textContent";

const listaTask = document.querySelector("#lista-task");
console.log(listaTask.textContent);

listaTask.textContent = "Nuova lista! grazie a titolo.textContent";

// ── QUERYSELECTOR vs QUERYSELECTORALL ────────────────────────────────────────
// querySelector(".task") → restituisce SOLO il primo elemento trovato con
// quella classe, poi si ferma. Gli altri elementi con la stessa classe vengono
// ignorati.
const primoTask = document.querySelector(".task");
primoTask.textContent = "Solo io sono cambiato! (querySelector)";
// Risultato: solo il primo <li class="task"> viene modificato.
// Il secondo e il terzo <li class="task"> restano invariati.

// querySelectorAll(".task") → restituisce UNA NODELIST con TUTTI gli elementi
// che corrispondono al selettore. Una NodeList è simile a un array: puoi
// scorrerla con forEach, ma non ha tutti i metodi degli array (es. map, filter).
const tuttiTask = document.querySelectorAll(".task");
// tuttiTask = NodeList [ li, li, li ]  ← tutti e 3 i <li class="task">

tuttiTask.forEach(task => {
    task.textContent = "Tutti modificati! (querySelectorAll + forEach)";
});
// Risultato: tutti e 3 i <li class="task"> vengono modificati.
