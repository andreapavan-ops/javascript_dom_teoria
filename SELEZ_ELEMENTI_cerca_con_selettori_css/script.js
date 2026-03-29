// Per ID (con il #)
const titolo = document.querySelector("#titolo-principale");

// Per classe (con il .)
const intro = document.querySelector(".intro");

// Per tag
const primoLink = document.querySelector("a");

// Selettori complessi (come in CSS!)
const linkAttivo = document.querySelector("nav a.attivo");
const primoTask = document.querySelector("#lista-task .task");
const emailInput = document.querySelector("input[type='email']");
const footer = document.querySelector("footer p[data-anno]");

console.log(linkAttivo.textContent);  // "Chi siamo"

// 1. Cambiare il testo di un titolo
const titoloH1 = document.querySelector("h1");
titoloH1.textContent = "Ciao mondo! ...ho cambiato il titolo con la querySelector";



//È il metodo più versatile. Se conoscete i selettori CSS, sapete già usarlo. Consiglio: usate quasi sempre questo.

/*
  querySelector() - riepilogo selettori:

  #titolo-principale   → elemento con ID "titolo-principale"
  .intro               → primo elemento con classe "intro"
  a                    → primo tag <a> della pagina
  nav a.attivo         → primo <a class="attivo"> dentro un <nav>
  #lista-task .task    → primo .task dentro #lista-task
  input[type='email']  → primo input di tipo email
  footer p[data-anno]  → primo <p data-anno> dentro il <footer>

  Restituisce SEMPRE e solo il PRIMO elemento che corrisponde.

  // 1. Cambiare il testo di un titolo
const titolo = document.querySelector("h1");
titolo.textContent = "Ciao mondo!";

// 2. Cambiare lo stile
const box = document.querySelector(".box");
box.style.backgroundColor = "red";

// 3. Aggiungere un evento (click, hover, ecc.)
const btn = document.querySelector("#mio-bottone");
btn.addEventListener("click", function() {
    alert("Hai cliccato!");
});

// 4. Leggere il valore di un input
const email = document.querySelector("input[type='email']");
console.log(email.value); // quello che ha scritto l'utente

// 5. querySelectorAll → prende TUTTI gli elementi (non solo il primo)
const tuttITask = document.querySelectorAll(".task");
tuttITask.forEach(task => {
    task.style.color = "blue"; // colora tutti i .task
});

*/
