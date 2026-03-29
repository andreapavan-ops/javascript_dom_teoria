// ============================================================
//  GESTIONE DEGLI ATTRIBUTI HTML CON IL DOM
// ============================================================
//
//  Gli ATTRIBUTI sono le proprietà scritte direttamente nel tag HTML,
//  es. href, class, id, type, placeholder, data-*, ecc.
//
//  Il DOM offre tre metodi dedicati per lavorarci:
//    - getAttribute(nome)           → LEGGE il valore di un attributo
//    - setAttribute(nome, valore)   → SCRIVE o MODIFICA un attributo
//    - removeAttribute(nome)        → RIMUOVE completamente un attributo
// ============================================================


// -----------------------------------------------------------
//  SELEZIONARE L'ELEMENTO DI PARTENZA
// -----------------------------------------------------------
//  querySelector("a.attivo") trova il primo <a> che ha la
//  classe "attivo". Nel nostro HTML è: <a class="link-nav attivo">
// -----------------------------------------------------------
const link = document.querySelector("a.attivo");


// -----------------------------------------------------------
//  1. getAttribute(nome) — LEGGERE un attributo
// -----------------------------------------------------------
//  Restituisce il valore dell'attributo come stringa.
//  Se l'attributo non esiste, restituisce null.
// -----------------------------------------------------------
console.log(link.getAttribute("href"));
//  → "#"
//  Legge l'attributo href del link selezionato.

console.log(link.getAttribute("class"));
//  → "link-nav attivo"
//  Nota: getAttribute("class") restituisce l'intera stringa di classi,
//  a differenza di link.classList che restituisce un oggetto DOMTokenList.


// -----------------------------------------------------------
//  2. setAttribute(nome, valore) — SCRIVERE / MODIFICARE un attributo
// -----------------------------------------------------------
//  Se l'attributo esiste già → lo sovrascrive con il nuovo valore.
//  Se l'attributo NON esiste → lo crea da zero.
// -----------------------------------------------------------
link.setAttribute("href", "https://esempio.com");
//  Modifica l'href esistente: da "#" a "https://esempio.com"

link.setAttribute("target", "_blank");
//  Crea un attributo nuovo: il link ora si aprirà in un nuovo tab.
//  Nel HTML originale <a> non aveva target, ora lo ha.


// -----------------------------------------------------------
//  3. removeAttribute(nome) — RIMUOVERE un attributo
// -----------------------------------------------------------
//  Elimina completamente l'attributo dal tag HTML.
//  Equivale a cancellare la parola target="_blank" dal codice sorgente.
// -----------------------------------------------------------
link.removeAttribute("target");
//  Dopo questa riga il link NON ha più l'attributo target:
//  si aprirà nella stessa scheda (comportamento predefinito).


// -----------------------------------------------------------
//  RIEPILOGO VISIVO
// -----------------------------------------------------------
//
//  PRIMA delle modifiche:
//    <a href="#" class="link-nav attivo">Chi siamo</a>
//
//  DOPO setAttribute("href", ...) e setAttribute("target", "_blank"):
//    <a href="https://esempio.com" class="link-nav attivo" target="_blank">Chi siamo</a>
//
//  DOPO removeAttribute("target"):
//    <a href="https://esempio.com" class="link-nav attivo">Chi siamo</a>
//
// -----------------------------------------------------------
//
//  DIFFERENZA TRA getAttribute e la proprietà diretta:
//
//    link.getAttribute("href")  → restituisce il valore scritto nell'HTML
//                                 es. "#" oppure "https://esempio.com"
//
//    link.href                  → restituisce l'URL assoluto risolto dal browser
//                                 es. "http://127.0.0.1:5500/#"
//
//  Per confrontare valori come li hai scritti nel codice HTML,
//  usa sempre getAttribute().
// -----------------------------------------------------------









// ============================================================
//  PROPRIETÀ DIRETTE — Alternativa a getAttribute/setAttribute
// ============================================================
//
//  Oltre ai metodi get/setAttribute, il DOM espone molti attributi
//  come PROPRIETÀ DIRETTE dell'oggetto JS. Puoi leggerle e scriverle
//  come se fossero variabili normali, senza chiamare un metodo.
//
//  Quando usare la proprietà diretta invece di setAttribute?
//  → Quando lavori con valori booleani (disabled, checked, hidden)
//    o con proprietà che il browser normalizza (src, value).
//  → setAttribute è preferibile per attributi personalizzati o
//    attributi HTML che non hanno una proprietà JS equivalente.
// ============================================================


// -----------------------------------------------------------
//  PROPRIETÀ DI UN'IMMAGINE: src, alt
// -----------------------------------------------------------
//  querySelector("img") seleziona il primo <img> nella pagina.
//  Nota: nel nostro HTML non c'è un <img>, questo è un esempio
//  da applicare quando la pagina ne contiene uno.
// -----------------------------------------------------------
const img = document.querySelector("img");

img.src = "nuova-immagine.jpg";
//  Cambia la sorgente dell'immagine → il browser carica subito
//  la nuova immagine senza ricaricare la pagina.

img.alt = "Descrizione nuova";
//  Cambia il testo alternativo (accessibilità e SEO).


// -----------------------------------------------------------
//  PROPRIETÀ DI UN INPUT: value, placeholder, disabled
// -----------------------------------------------------------
//  querySelector("#nome") seleziona l'input con id="nome".
//  Nel nostro HTML: <input type="text" id="nome" placeholder="Il tuo nome">
// -----------------------------------------------------------
const inputNome = document.querySelector("#nome");

inputNome.value = "Mario Rossi";
//  Imposta il testo visibile dentro l'input.
//  È come se l'utente avesse già scritto "Mario Rossi" nel campo.
//  ATTENZIONE: .value non è un attributo HTML statico, è lo stato
//  dinamico del campo → getAttribute("value") darebbe il valore
//  iniziale scritto nell'HTML, non quello corrente.

inputNome.placeholder = "Scrivi qui";
//  Cambia il testo grigio suggerito quando il campo è vuoto.

inputNome.disabled = true;
//  Disabilita l'input: l'utente non può più modificarlo.
//  Equivale ad aggiungere l'attributo HTML: <input disabled>
//  Per riabilitarlo: inputNome.disabled = false;


// -----------------------------------------------------------
//  PROPRIETÀ DI UNA CHECKBOX: checked
// -----------------------------------------------------------
//  Seleziona un input di tipo checkbox con il selettore di attributo.
//  Nel nostro HTML non c'è una checkbox, esempio generico.
// -----------------------------------------------------------
const checkbox = document.querySelector("input[type='checkbox']");

checkbox.checked = true;
//  Spunta la checkbox via JavaScript, come se l'utente ci avesse cliccato.
//  Per deselectarla: checkbox.checked = false;
//  Per leggere lo stato: if (checkbox.checked) { ... }


// ============================================================
//  DATA ATTRIBUTES — Attributi personalizzati con data-*
// ============================================================
//
//  I data attributes permettono di aggiungere informazioni custom
//  direttamente nei tag HTML, senza usare attributi non standard.
//  La convenzione è: data-nome-della-cosa="valore"
//
//  Sono utilissimi per collegare dati ai elementi HTML senza
//  doverli cercare in variabili JS separate.
//
//  Esempio HTML:
//    <article class="card" data-id="42" data-categoria="sport">...</article>
//
// ============================================================
//  IMPORTANTE: la riga seguente è HTML, non JavaScript.
//  In un file .js non può stare così — va messa nell'HTML.
//  È lasciata qui solo come riferimento visivo del markup.
// ============================================================

// <article class="card" data-id="42" data-categoria="sport">...</article>

const card = document.querySelector(".card");
//  Seleziona il primo elemento con classe "card".
//  Nel nostro HTML: <div class="card"> nel foglio di stile.


// -----------------------------------------------------------
//  dataset — l'oggetto che raccoglie tutti i data attributes
// -----------------------------------------------------------
//  Il browser converte automaticamente data-nome-cosa → dataset.nomeCosa
//  (rimuove "data-" e converte il kebab-case in camelCase)
// -----------------------------------------------------------

console.log(card.dataset.id);
//  → "42"   (legge data-id="42")

console.log(card.dataset.categoria);
//  → "sport"   (legge data-categoria="sport")


// -----------------------------------------------------------
//  Modificare un data attribute esistente
// -----------------------------------------------------------
card.dataset.id = "99";
//  Sovrascrive data-id: nell'HTML diventa data-id="99"


// -----------------------------------------------------------
//  Aggiungere un data attribute nuovo
// -----------------------------------------------------------
card.dataset.autore = "Mario";
//  Crea un nuovo attributo → nell'HTML diventa: data-autore="Mario"
//  Non esisteva prima, il browser lo aggiunge automaticamente.


// -----------------------------------------------------------
//  Selezionare elementi per data attribute
// -----------------------------------------------------------
const sportCards = document.querySelectorAll("[data-categoria='sport']");
//  Trova TUTTI gli elementi che hanno data-categoria="sport".
//  Restituisce una NodeList (simile a un array).
//  Utile per filtrare dinamicamente card, prodotti, voci di menu, ecc.
//
//  Esempio pratico: mostrare solo le card della categoria selezionata
//  da un filtro → leggi dataset.categoria e confronta con il filtro attivo.