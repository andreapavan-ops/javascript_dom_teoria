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
