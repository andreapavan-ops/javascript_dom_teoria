// ============================================================
//  RIMUOVERE ELEMENTI DAL DOM
//  Il DOM (Document Object Model) è la struttura ad albero
//  che rappresenta la pagina HTML in memoria.
//  Rimuovere un elemento significa eliminarlo visivamente
//  dalla pagina E dalla struttura del DOM.
// ============================================================

// ── Metodo MODERNO (consigliato): element.remove() ──────────
// Chiami .remove() direttamente sull'elemento che vuoi eliminare.
// Non hai bisogno di conoscere il genitore: l'elemento si
// "auto-elimina" dalla pagina.
//
// Uso pratico: eliminare una card completata, chiudere un alert,
// rimuovere un messaggio di errore dopo che l'utente lo ha letto.

const task = document.querySelector(".task.completato");
// document.querySelector() cerca il PRIMO elemento che corrisponde
// al selettore CSS indicato (qui: un elemento con classe "task"
// E classe "completato").
task.remove();
// L'elemento scompare dalla pagina immediatamente.
// ⚠️  Se task è null (elemento non trovato), questo genera un errore.
//     In produzione conviene fare: if (task) task.remove();


// ── Metodo CLASSICO: parentElement.removeChild(figlio) ──────
// Il metodo removeChild() va chiamato sul GENITORE e riceve
// come argomento il figlio da eliminare.
// È più verboso del moderno .remove(), ma utile se devi già
// lavorare con il riferimento al genitore.
//
// Uso pratico: eliminare il primo elemento di una lista,
// svuotare una lista rimuovendo un item alla volta.

const lista = document.querySelector("#lista-task");
// Seleziona l'elemento <ul> o <ol> con id="lista-task"

const primoFiglio = lista.firstElementChild;
// .firstElementChild restituisce il primo figlio che sia un
// ELEMENTO HTML (ignora i nodi di testo come spazi/newline).
// Equivale a prendere il primo <li> dentro la lista.

lista.removeChild(primoFiglio);
// Rimuove primoFiglio dalla lista. L'elemento viene staccato
// dal DOM ma rimane in memoria nella variabile primoFiglio:
// potresti reinserirlo altrove se ti servisse.


// ============================================================
//  SOSTITUIRE ELEMENTI NEL DOM
//  Sostituire = rimuovere un elemento esistente e mettere
//  al suo posto uno nuovo, in un'unica operazione.
// ============================================================

// ── Metodo MODERNO: element.replaceWith(nuovoElemento) ──────
// Sostituisce l'elemento direttamente, senza bisogno di
// conoscere il genitore. Più leggibile e conciso.
//
// Uso pratico: aggiornare un titolo dopo il caricamento dei dati,
// sostituire un'immagine placeholder con quella reale,
// sostituire un form con un messaggio di conferma.

const vecchioTitolo = document.querySelector("#titolo-principale");
// Recupera l'elemento attuale con id="titolo-principale"

const nuovoTitolo = document.createElement("h1");
// document.createElement() crea un nuovo elemento HTML in memoria
// (non è ancora visibile nella pagina finché non viene inserito)

nuovoTitolo.textContent = "Titolo sostituito!";
// Imposta il testo visibile del nuovo elemento

nuovoTitolo.id = "titolo-principale";
// Mantiene lo stesso id così il CSS e altri script continuano
// a trovarlo con lo stesso selettore

vecchioTitolo.replaceWith(nuovoTitolo);
// Rimuove vecchioTitolo e inserisce nuovoTitolo al suo posto,
// conservando la posizione nella struttura della pagina.


// ── Metodo CLASSICO: parent.replaceChild(nuovo, vecchio) ────
// Va chiamato sul GENITORE. I parametri sono nell'ordine:
//   1° argomento → il NUOVO elemento (quello che arriva)
//   2° argomento → il VECCHIO elemento (quello che viene rimosso)
// ⚠️  L'ordine degli argomenti è controintuitivo: prima il nuovo,
//     poi il vecchio!
//
// Uso pratico: stessa casistica del moderno, ma in codice legacy
// o quando già hai il riferimento al genitore.

const genitore = document.querySelector("#contenuto");
// Seleziona il contenitore padre che contiene vecchioElemento

genitore.replaceChild(nuovoElemento, vecchioElemento);
// Sostituisce vecchioElemento con nuovoElemento all'interno
// di genitore. vecchioElemento deve essere un figlio diretto
// di genitore, altrimenti genera un errore.



// ============================================================
//  RIMUOVERE TUTTI I FIGLI DI UN ELEMENTO
//  A volte non vuoi eliminare un solo elemento, ma svuotare
//  completamente un contenitore (es. azzerare una lista,
//  cancellare i risultati di una ricerca prima di mostrarne
//  di nuovi).
//  Esistono tre approcci con diversi pro e contro.
// ============================================================

const lista = document.querySelector("#lista-task");
// Seleziona il contenitore da svuotare (es. <ul id="lista-task">)


// ── 1) Modo RAPIDO: innerHTML = "" ──────────────────────────
// Imposta il contenuto HTML interno a stringa vuota:
// tutti i figli vengono rimossi in una riga sola.
//
// ⚠️  Attenzione: innerHTML distrugge anche eventuali event
//     listener collegati agli elementi figli (se non usi
//     addEventListener con delegation sul genitore).
//     Per liste semplici senza listener è il modo più veloce.
//
// Uso pratico: svuotare una lista di risultati prima di
// mostrare nuovi dati arrivati dal server.

lista.innerHTML = "";


// ── 2) Modo SICURO: ciclo while con removeChild() ───────────
// Rimuove un figlio alla volta finché ce ne sono.
// .firstChild restituisce il primo nodo figlio di qualsiasi
// tipo (elementi HTML, nodi di testo, commenti).
//
// ✅ Vantaggio: non tocca gli event listener del genitore
//    e non usa innerHTML (nessun rischio di XSS accidentale).
// ⚠️  È più verboso e leggermente più lento su liste enormi.
//
// Uso pratico: svuotare un contenitore quando i figli hanno
// listener importanti da non perdere, o in contesti dove
// innerHTML è sconsigliato per sicurezza.

while (lista.firstChild) {
    // Il ciclo continua finché esiste almeno un figlio.
    // Ad ogni iterazione rimuove il primo → il secondo
    // diventa il nuovo primo → e così via fino a lista vuota.
    lista.removeChild(lista.firstChild);
}


// ── 3) Modo MODERNO: replaceChildren() ──────────────────────
// Metodo introdotto nei browser moderni.
// Senza argomenti → svuota il contenitore (come innerHTML = "").
// Con argomenti   → svuota E inserisce i nuovi figli in un
//                   solo passaggio, rimpiazzando tutto il
//                   contenuto precedente.
//
// ✅ Più leggibile e semanticamente esplicito di innerHTML = "".
// ✅ Non usa innerHTML, quindi nessun rischio XSS.
// ⚠️  Non supportato da browser molto vecchi (IE non ce l'ha).
//
// Uso pratico: aggiornare dinamicamente una lista di card
// o di opzioni ogni volta che cambiano i dati.

lista.replaceChildren();            // svuota tutto il contenitore
lista.replaceChildren(el1, el2);    // svuota e inserisce el1, el2 come nuovi figli