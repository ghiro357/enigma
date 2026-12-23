// gioca.js - The keyboard goes to the game, and Shift+Esc takes it back.
// (Inside the game Tab moves between the objects, so it cannot leave.)
const gioco = document.getElementById("gioco");
const torna = document.getElementById("torna");

async function esci(evento) {
  if (evento.key !== "Escape" || !evento.shiftKey) return;
  evento.preventDefault();
  evento.stopImmediatePropagation();
  // In full screen the link is hidden behind the game: leave it first.
  const pagina = gioco.contentDocument;
  if (pagina.fullscreenElement) {
    await pagina.exitFullscreen().catch(() => {});
    // The browser gives the focus back to the game just after: wait for it.
    await new Promise((fatto) => setTimeout(fatto, 300));
  }
  torna.focus();
}

function prepara() {
  // The same function added twice to the same window counts once.
  gioco.contentWindow.addEventListener("keydown", esci, true);
  gioco.contentWindow.focus();
}

gioco.addEventListener("load", prepara);
// The game may be ready before this file (for example from the cache).
if (gioco.contentDocument?.readyState === "complete"
    && gioco.contentWindow.location.href !== "about:blank") prepara();
