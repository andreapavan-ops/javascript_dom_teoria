// ============================================================
// CREARE NUOVI ELEMENTI NEL DOM
// Il DOM (Document Object Model) rappresenta la pagina HTML
// come un albero di nodi. JavaScript ci permette di creare
// nuovi nodi e aggiungerli alla pagina SENZA ricaricarla.
// ============================================================


// ------------------------------------------------------------
// ESEMPIO BASE: creare un <li> e aggiungerlo a una lista
// Il processo si divide sempre in 3 fasi:
// ------------------------------------------------------------

// 1. CREARE l'elemento (esiste in memoria, non ancora nella pagina)
//    document.createElement("tag") crea un nodo HTML in memoria.
//    In questo momento l'elemento NON è visibile all'utente.
const nuovoTask = document.createElement("li");

// 2. CONFIGURARE l'elemento prima di inserirlo
//    .textContent → imposta il testo interno dell'elemento
//    .classList.add() → aggiunge una classe CSS (per stile o selezione)
//    .dataset.id → scrive un attributo data-id="4" sull'elemento HTML
//                  utile per associare un ID logico (es. ID del database)
nuovoTask.textContent = "Nuovo task aggiunto!";
nuovoTask.classList.add("task");
nuovoTask.dataset.id = "4";

// 3. INSERIRE nella pagina
//    Prima selezionamo il contenitore padre (già esistente nell'HTML).
//    .appendChild() aggiunge il nuovo elemento come ULTIMO figlio del padre.
const lista = document.querySelector("#lista-task");
lista.appendChild(nuovoTask);
// Ora il <li> è visibile nella pagina!


// ============================================================
// METODI DI INSERIMENTO: dove posizionare il nuovo elemento
// Tutti questi metodi spostano l'elemento (non lo duplicano).
// ============================================================

const contenitore = document.querySelector("#contenuto");
const nuovoElemento = document.createElement("p");
nuovoElemento.textContent = "Sono un nuovo paragrafo";

// ALLA FINE (come ultimo figlio)
// appendChild: metodo classico, funziona in tutti i browser
contenitore.appendChild(nuovoElemento);
// append: metodo moderno, equivalente ma più flessibile (vedi sotto)
contenitore.append(nuovoElemento);

// ALL'INIZIO (come primo figlio)
// prepend: inserisce l'elemento prima di tutti gli altri figli
contenitore.prepend(nuovoElemento);

// PRIMA di un elemento specifico (metodo classico)
// insertBefore(nuovo, riferimento) → inserisce "nuovo" prima di "riferimento"
// Richiede di chiamare il metodo sul PADRE dell'elemento di riferimento
const intro = document.querySelector(".intro");
contenitore.insertBefore(nuovoElemento, intro);

// DOPO un elemento specifico (metodo moderno)
// .after() si chiama direttamente sull'elemento di riferimento
intro.after(nuovoElemento);

// PRIMA di un elemento specifico (metodo moderno)
// .before() si chiama direttamente sull'elemento di riferimento
intro.before(nuovoElemento);


// ============================================================
// DIFFERENZA TRA appendChild, append e prepend
// ============================================================

// appendChild: accetta solo UN nodo alla volta
lista.appendChild(nuovoTask);

// append: accetta MULTIPLI nodi e anche stringhe di testo!
// Utile per inserire più elementi in una sola istruzione.
// Le stringhe vengono create come nodi di testo (non HTML).
lista.append(task1, task2, "testo puro");

// prepend: come append, ma inserisce all'INIZIO del contenitore
// Anche qui accetta più argomenti in una sola chiamata.
lista.prepend(task1, task2);
