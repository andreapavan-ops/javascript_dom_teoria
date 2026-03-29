// Seleziona l'elemento con id="contenuto" dal DOM
const contenuto = document.querySelector("#contenuto");

// LEGGERE innerHTML: restituisce tutto l'HTML interno come stringa (inclusi tag figli)
console.log(contenuto.innerHTML);

// Seleziona l'elemento con id="lista-task" (una <ul> o <ol>)
const lista = document.querySelector("#lista-task");

// MODIFICARE innerHTML: sostituisce completamente il contenuto interno
// con la stringa HTML assegnata (template literal con backtick)
lista.innerHTML = `
    <li class="task">Primo task nuovo</li>
    <li class="task">Secondo task nuovo</li>
`;
// ATTENZIONE: il contenuto precedente della lista è stato completamente cancellato!

// DIFFERENZA tra innerHTML e textContent:
//
// innerHTML → il browser ESEGUE i tag HTML che gli passi
//   es: elemento.innerHTML = "<b>ciao</b>"
//   → l'utente vede "ciao" in GRASSETTO (il tag <b> viene applicato)
//
// textContent → il browser tratta tutto come TESTO PURO, ignora i tag
//   es: elemento.textContent = "<b>ciao</b>"
//   → l'utente vede letteralmente la stringa "<b>ciao</b>" sullo schermo
//
// Usa textContent quando vuoi mostrare testo semplice (più sicuro)
// Usa innerHTML quando vuoi inserire vero HTML con tag e struttura