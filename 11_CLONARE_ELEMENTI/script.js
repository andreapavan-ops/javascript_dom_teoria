// document.querySelector(selettore) → cerca nel DOM il PRIMO elemento che
// corrisponde al selettore CSS indicato (qui: il primo elemento con classe "card").
// Restituisce un riferimento all'elemento HTML, oppure null se non trovato.
const card = document.querySelector(".card");

// ─── cloneNode(false) ───────────────────────────────────────────────────────
// cloneNode() crea una copia identica di un nodo HTML già presente nel DOM.
// Il parametro BOOLEANO controlla se copiare anche i figli:
//   false → "shallow clone" = copia solo il tag e gli attributi, senza contenuto interno
//   true  → "deep clone"    = copia tutto: tag, attributi, testi, figli annidati
//
// USO PRATICO: utile quando vuoi un elemento vuoto dello stesso tipo
//              (es. una card senza testo, da riempire dopo via JS)
const cloneVuoto = card.cloneNode(false);

// ─── cloneNode(true) ────────────────────────────────────────────────────────
// Deep clone: copia l'elemento con TUTTA la struttura interna (h3, p, img, ecc.)
//
// IMPORTANTE: il clone NON è ancora visibile nella pagina!
// Esiste in memoria (come variabile JS) ma non è stato ancora inserito nel DOM.
// USO PRATICO: duplicare card, list item, template di layout senza riscrivere l'HTML
const cloneCompleto = card.cloneNode(true);

// ─── Modifica del clone ──────────────────────────────────────────────────────
// Posso modificare il clone liberamente PRIMA di inserirlo nella pagina.
// L'originale (card) resta invariato: il clone è un oggetto completamente separato.
// .querySelector() funziona anche su un nodo che non è ancora nel DOM.
cloneCompleto.querySelector("h3").textContent = "Card copiata!";

// ─── Inserimento nel DOM ─────────────────────────────────────────────────────
// .append() aggiunge il nodo come ULTIMO FIGLIO dell'elemento selezionato.
// Solo a questo punto il clone diventa visibile nella pagina.
// Alternativa: .prepend() lo aggiunge come primo figlio,
//              .insertBefore() permette di scegliere la posizione esatta.
document.querySelector("#contenuto").append(cloneCompleto);