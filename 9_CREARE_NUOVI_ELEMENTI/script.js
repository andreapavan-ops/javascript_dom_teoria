// ============================================================
// CREARE NUOVI ELEMENTI NEL DOM
// ============================================================
// JavaScript permette di creare elementi HTML "al volo" e
// inserirli nella pagina senza ricaricarla.
// Ci sono due approcci principali: createElement e innerHTML.
// ============================================================


// ------------------------------------------------------------
// Approccio 1: createElement() — sicuro e consigliato
// ------------------------------------------------------------
// Ogni elemento viene creato separatamente e poi assemblato.
// È il metodo più sicuro perché NON interpreta HTML grezzo,
// quindi non è vulnerabile a XSS (iniezione di codice malevolo).

function creaCard(titolo, descrizione) {

    // document.createElement("tag") → crea un elemento HTML in memoria
    // (non appare ancora nella pagina finché non viene aggiunto al DOM)
    const card = document.createElement("div");

    // classList.add() → aggiunge una classe CSS all'elemento
    // equivalente a scrivere <div class="card"> nell'HTML
    card.classList.add("card");

    const h3 = document.createElement("h3");

    // textContent → imposta il testo dell'elemento (solo testo, no HTML)
    // Più sicuro di innerHTML perché non esegue tag HTML inseriti
    h3.textContent = titolo;

    const p = document.createElement("p");
    p.textContent = descrizione;

    const btn = document.createElement("button");
    btn.textContent = "Dettagli";
    btn.classList.add("btn-dettagli");

    // append() → inserisce uno o più figli dentro l'elemento
    // Qui aggiungiamo h3, p e btn come figli di card, nell'ordine indicato
    card.append(h3, p, btn);

    // return restituisce l'elemento costruito, così chi chiama la funzione
    // può decidere dove e quando inserirlo nel DOM
    return card;
}

// Uso pratico:
// document.querySelector() → seleziona il primo elemento che corrisponde al selettore CSS
// "#contenuto" seleziona l'elemento con id="contenuto"
const contenitore = document.querySelector("#contenuto");

// append() aggiunge la card creata come ultimo figlio del contenitore
// La card appare ora nella pagina!
contenitore.append(creaCard("Titolo 1", "Descrizione del primo elemento"));


// ------------------------------------------------------------
// Approccio 2: innerHTML con template literal — comodo ma meno sicuro
// ------------------------------------------------------------
// innerHTML permette di scrivere HTML come stringa direttamente.
// I template literal (backtick `) consentono di inserire variabili
// con la sintassi ${variabile}, rendendo il codice più leggibile.
//
// ⚠️ ATTENZIONE: se titolo/descrizione provengono da input utente,
// un testo come <script>alert('hack')</script> verrebbe eseguito!
// In quel caso usare sempre l'Approccio 1.

function creaCardHTML(titolo, descrizione) {

    // Creiamo comunque il div wrapper con createElement (buona pratica)
    const card = document.createElement("div");
    card.classList.add("card");

    // innerHTML = "..." → scrive HTML grezzo dentro l'elemento
    // Il browser interpreta i tag e crea i relativi nodi DOM
    // I backtick permettono HTML multiriga e interpolazione con ${}
    card.innerHTML = `
        <h3>${titolo}</h3>
        <p>${descrizione}</p>
        <button class="btn-dettagli">Dettagli</button>
    `;

    return card;
}
