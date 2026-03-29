// ============================================================
// NAVIGARE IL DOM — Spostarsi tra elementi HTML con JavaScript
// ============================================================
// Il DOM è una struttura ad albero: ogni tag HTML è un "nodo".
// Con queste proprietà possiamo spostarci tra nodi senza
// dover fare un nuovo querySelector() ogni volta.
// ============================================================


// -------------------------------------------------------
// NAVIGAZIONE TRA ELEMENTI (ignora nodi di testo e spazi)
// -------------------------------------------------------
// Queste proprietà restituiscono solo tag HTML veri (es. <li>, <div>).
// Sono le più usate in pratica perché ignorano spazi e a-capo.

const lista = document.querySelector("#lista-task");
// Recupera l'elemento <ul id="lista-task"> come punto di partenza.

// --- FIGLI (dall'elemento genitore verso i figli) ---

lista.children;
// Restituisce una HTMLCollection con tutti i figli diretti elemento.
// Esempio: se <ul> contiene 3 <li>, qui trovi tutti e 3.

lista.firstElementChild;
// Il primo figlio elemento — in genere il primo <li>.
// Utile per fare qualcosa solo al primo elemento di una lista.

lista.lastElementChild;
// L'ultimo figlio elemento — l'ultimo <li>.
// Utile per aggiungere un elemento dopo l'ultimo, o per stili CSS via JS.

lista.childElementCount;
// Numero intero di figli elemento (non conta i nodi di testo).
// Esempio pratico: sapere quante task ci sono in lista senza fare .length.

// --- GENITORE (dall'elemento figlio verso il padre) ---

const task = document.querySelector(".task");
// Recupera il primo <li class="task"> della pagina.

task.parentElement;
// Risale di un livello e restituisce l'elemento genitore (<ul>).
// Utile quando hai un riferimento al figlio ma ti serve il contenitore.

// --- FRATELLI (elementi allo stesso livello nel DOM) ---

task.nextElementSibling;
// Il prossimo <li> dopo quello corrente.
// Se sei sull'ultimo, restituisce null.

task.previousElementSibling;
// Il <li> precedente.
// Se sei sul primo, restituisce null — da verificare prima di usarlo!


// -------------------------------------------------------
// NAVIGAZIONE TRA NODI (include testo, commenti e spazi)
// -------------------------------------------------------
// Queste proprietà "vedono" TUTTO ciò che c'è nell'HTML,
// compresi gli spazi bianchi e gli "a capo" tra i tag.
// Si usano raramente, ma è importante capire perché
// a volte firstChild ti restituisce un nodo di testo inatteso.

lista.childNodes;
// NodeList con TUTTI i nodi figli: elementi, testi, commenti.
// Se c'è uno spazio/a-capo tra i tag nell'HTML, compare qui.

lista.firstChild;
// Il primo nodo figlio — spesso è "\n  " (un ritorno a capo + spazi)
// perché l'HTML è indentato. Non usare se vuoi solo tag HTML!

lista.lastChild;
// L'ultimo nodo figlio (stesso problema: potrebbe essere uno spazio).

task.nextSibling;
// Il nodo successivo — quasi sempre "\n" (a-capo) in HTML indentato.
// Per ottenere il fratello elemento usa nextElementSibling (vedi sopra).

task.previousSibling;
// Il nodo precedente (stesso ragionamento).

task.parentNode;
// Il nodo genitore — simile a parentElement, ma restituisce
// anche Document o DocumentFragment (non solo tag HTML).
// In pratica si comporta uguale a parentElement nella maggior parte dei casi.


// -------------------------------------------------------
// closest() — RISALIRE l'albero cercando un antenato
// -------------------------------------------------------
// Non sale di un solo livello, ma risale tutto l'albero
// finché non trova un elemento che corrisponde al selettore CSS dato.
// Se non lo trova, restituisce null.

const bottone = document.querySelector(".btn-dettagli");
// Recupera il bottone (che potrebbe essere annidato in vari div).

const card = bottone.closest(".card");
// Parte dal bottone e risale il DOM cercando il primo antenato con classe "card".
// Esempio struttura HTML:
//   <div class="card">
//     <div class="card-body">
//       <button class="btn-dettagli">Dettagli</button>  ← punto di partenza
//     </div>
//   </div>                                              ← risultato di closest()

// PERCHÉ è utile? → Event delegation!
// Invece di mettere un listener su ogni singolo bottone,
// ne metti uno solo sul contenitore e usi closest() per
// risalire all'elemento che ti interessa (lo vedremo nella prossima lezione).
