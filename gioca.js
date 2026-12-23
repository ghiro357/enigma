// gioca.js - The keyboard goes to the game, and Shift+Esc takes it back.
// (Inside the game Tab moves between the objects, so it cannot leave.)
const gioco = document.getElementById("gioco");
const torna = document.getElementById("torna");

function prepara() {
  gioco.contentWindow.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && evento.shiftKey) {
      evento.preventDefault();
      evento.stopImmediatePropagation();
      torna.focus();
    }
  }, true);
  gioco.contentWindow.focus();
}

gioco.addEventListener("load", prepara);
