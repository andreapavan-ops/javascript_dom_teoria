// Seleziona l'elemento con id="titolo-principale"
const titolo = document.getElementById("titolo-principale");
console.log(titolo);              // <h1 id="titolo-principale">La mia pagina</h1>
console.log(titolo.textContent);  // "La mia pagina"
titolo.textContent = "La mia string";

// Se l'ID non esiste, restituisce null
const fantasma = document.getElementById("non-esiste");
console.log(fantasma);            // null