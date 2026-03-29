// querySelectorAll() restituisce una NodeList con TUTTI gli elementi
// che corrispondono al selettore CSS passato come argomento.
// A differenza di querySelector() che restituisce solo il primo, qui li prende tutti.
const links = document.querySelectorAll(".link-nav");
console.log(links);          // NodeList(3) [a.link-nav, a.link-nav.attivo, a.link-nav]
console.log(links.length);   // 3 → numero di elementi trovati

// --- ITERAZIONE con for...of ---
// for...of funziona su qualsiasi oggetto "iterable", inclusa NodeList.
// Ad ogni ciclo, link è un singolo elemento DOM.
for (const link of links) {
    console.log(link.textContent); // .textContent legge il testo visibile dell'elemento
}
// Output:
// "Home"
// "Chi siamo"
// "Contatti"

// --- ITERAZIONE con forEach ---
// NodeList supporta nativamente forEach (a differenza di HTMLCollection).
// Equivalente al for...of, ma con sintassi a callback (arrow function).
links.forEach(link => {
    console.log(link.textContent);
});

// --- ACCESSO per INDICE ---
// Come un array, si può accedere a un elemento specifico con [indice].
// Gli indici partono da 0.
console.log(links[0].textContent);   // "Home"      → primo elemento
console.log(links[2].textContent);   // "Contatti"  → terzo elemento
console.log(links[1].textContent);   // "Chi siamo" → secondo elemento


// --- ATTENZIONE: NodeList NON è un vero array! ---
// Non supporta metodi come .map(), .filter(), .reduce() ecc.
// links.map() ❌ → TypeError: links.map is not a function

// Per usare i metodi array, bisogna prima convertire la NodeList:
const linkArray = [...links];           // spread operator → crea un Array
const linkArray2 = Array.from(links);   // Array.from()    → stessa cosa, più esplicita

// Ora funzionano tutti i metodi array:
// linkArray.map(link => link.textContent)    ✅
// linkArray.filter(link => link.classList.contains("attivo"))  ✅


// --- CAMBIARE IL TESTO DEL TITOLO PRINCIPALE ---

// ❌ querySelectorAll() è sbagliata per un singolo elemento:
// restituisce una NodeList, devi usare [0] per accedere all'elemento.
// Funziona, ma è inutilmente verboso.
document.querySelectorAll("#titolo-principale")[0].textContent = "Titolo cambiato con querySelectorAll";

// ✅ querySelector() è la scelta giusta quando cerchi UN solo elemento.
// Restituisce direttamente l'elemento (o null se non trovato).
document.querySelector("#titolo-principale").textContent = "Titolo cambiato con querySelector";

// ✅ getElementById() è ancora più diretto quando l'elemento ha un id.
// È il metodo più veloce (ottimizzato dal browser) per selezionare per id.
document.getElementById("titolo-principale").textContent = "Titolo cambiato con getElementById";

// REGOLA PRATICA:
// - querySelectorAll() → quando vuoi PIÙ elementi (restituisce NodeList)
// - querySelector()    → quando vuoi UN solo elemento con selettore CSS
// - getElementById()   → quando vuoi UN solo elemento tramite id (più performante)


// --- CAMBIARE IL TESTO A TUTTI I <li> con querySelectorAll() ✅ ---
// Questo è il caso d'uso CORRETTO: vogliamo modificare PIÙ elementi insieme.
const tasks = document.querySelectorAll(".task");

tasks.forEach(task => {
    task.textContent = "Li cambiati con querySelectorAll!";
});
// Tutti e 3 i <li class="task"> ora mostrano "Task completata!"