// ============================================================
// LEGGERE I DATI DI UN FORM IN JAVASCRIPT
// I form HTML raccolgono input dall'utente.
// JavaScript accede ai valori tramite il DOM.
// ============================================================


// --- INPUT DI TESTO ---
// document.querySelector("#nome") seleziona l'elemento con id="nome"
// La proprietà .value restituisce il testo attualmente scritto nel campo
// Uso pratico: leggere il nome utente prima di inviarlo al server
const nome = document.querySelector("#nome");
console.log(nome.value);          // es. "Mario" se l'utente ha scritto "Mario"


// --- SELECT (menu a tendina) ---
// .value restituisce il valore dell'opzione <option value="..."> selezionata
// Non restituisce il testo visibile, ma il valore dell'attributo value
// Uso pratico: leggere la scelta dell'utente in un menu (es. paese, categoria)
const select = document.querySelector("select");
console.log(select.value);        // es. "it" se l'opzione selezionata è <option value="it">Italia</option>


// --- CHECKBOX ---
// .checked restituisce true (spuntata) o false (non spuntata)
// Non si usa .value per le checkbox, ma .checked
// Uso pratico: verificare se l'utente ha accettato i termini e condizioni
const check = document.querySelector("input[type='checkbox']");
console.log(check.checked);       // true o false


// --- RADIO BUTTONS ---
// I radio button hanno lo stesso name="" → solo uno può essere selezionato
// Il selettore CSS :checked trova quello attualmente attivo
// L'operatore ?. (optional chaining) evita errori se nessun radio è selezionato:
//   se scelta è null, scelta?.value restituisce undefined invece di crashare
// Uso pratico: leggere la scelta in un gruppo (es. colore preferito, metodo di pagamento)
const scelta = document.querySelector("input[name='colore']:checked");
console.log(scelta?.value);       // es. "rosso", oppure undefined se nessuno è selezionato


// --- TEXTAREA ---
// Come l'input di testo, si legge con .value
// La textarea è un campo multi-riga (per testi lunghi come biografie, messaggi)
// Uso pratico: leggere una descrizione o un messaggio inserito dall'utente
const bio = document.querySelector("textarea");
console.log(bio.value);           // il testo completo scritto nella textarea


// --- SVUOTARE UN FORM ---
// Il metodo .reset() riporta tutti i campi del form ai valori iniziali
// È come premere il pulsante "Annulla" su un modulo cartaceo
// Uso pratico: pulire il form dopo l'invio dei dati, per permettere un nuovo inserimento
document.querySelector("form").reset();