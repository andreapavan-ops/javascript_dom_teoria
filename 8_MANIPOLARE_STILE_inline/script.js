
// ============================================================
//  MANIPOLARE LO STILE INLINE CON JAVASCRIPT
// ============================================================
//  Lo "stile inline" è quello scritto direttamente nell'HTML
//  come attributo style="...".
//  JavaScript permette di aggiungere, leggere e rimuovere
//  questi stili tramite la proprietà .style di ogni elemento.
// ============================================================


// ------------------------------------------------------------
// 1. SELEZIONARE L'ELEMENTO
// ------------------------------------------------------------
// document.querySelector() cerca nel documento HTML il PRIMO
// elemento che corrisponde al selettore CSS passato.
// "#titolo-principale" significa: cerca l'elemento con id="titolo-principale"
// Lo salviamo in una variabile per poterlo riutilizzare dopo.

const titolo = document.querySelector("#titolo-principale");


// ------------------------------------------------------------
// 2. IMPOSTARE UNO STILE INLINE
// ------------------------------------------------------------
// La proprietà .style permette di scrivere stili direttamente
// sull'elemento, come se scrivessimo style="..." nell'HTML.
//
// ⚠️ ATTENZIONE: in JS si usa il camelCase, NON il kebab-case del CSS!
//    CSS  →  font-size       background-color      border-radius
//    JS   →  fontSize        backgroundColor       borderRadius
//
// Il risultato è equivalente a scrivere nell'HTML:
// <h1 style="color:red; font-size:48px; background-color:#f0f0f0; padding:20px; border-radius:8px;">

titolo.style.color = "red";                  // colore del testo
titolo.style.fontSize = "48px";              // dimensione font (camelCase!)
titolo.style.backgroundColor = "#f0f0f0";   // colore di sfondo (camelCase!)
titolo.style.padding = "20px";               // spazio interno (dentro il bordo)
titolo.style.borderRadius = "8px";          // angoli arrotondati (camelCase!)


// ------------------------------------------------------------
// 3. LEGGERE UNO STILE INLINE
// ------------------------------------------------------------
// .style.nomeProprietà restituisce il valore SOLO se è stato
// impostato come stile inline (via JS o direttamente nell'HTML).
// Se lo stile viene da un file CSS esterno, restituisce stringa vuota "".

console.log(titolo.style.color);   // stampa: "red"  ✅ (impostato da noi sopra)


// ------------------------------------------------------------
// 4. RIMUOVERE UNO STILE INLINE
// ------------------------------------------------------------
// Per rimuovere uno stile inline, basta impostarlo a stringa vuota "".
// L'elemento torna ad usare lo stile definito nel CSS (se esiste).

titolo.style.color = "";   // rimuove il colore rosso → torna al default CSS


// ------------------------------------------------------------
// 5. LEGGERE LO STILE EFFETTIVO CON getComputedStyle()
// ------------------------------------------------------------
// .style legge SOLO gli stili inline.
// getComputedStyle() legge lo stile FINALE dell'elemento,
// cioè il risultato di TUTTI gli stili applicati:
// inline + CSS esterno + CSS del browser (stili di default).
//
// Uso pratico: utile quando vuoi sapere davvero che colore/font
// ha un elemento, indipendentemente da dove viene lo stile.

// Questo restituisce "" perché il colore è stato appena rimosso (riga sopra):
console.log(titolo.style.color);          // "" → nessuno stile inline attivo

// getComputedStyle() invece legge lo stile "calcolato" dal browser:
const stile = getComputedStyle(titolo);

console.log(stile.color);       // es. "rgb(0, 0, 0)"  → nero (default browser)
console.log(stile.fontSize);    // es. "32px"           → dimensione reale
console.log(stile.fontFamily);  // es. "Arial, sans-serif" → font reale
