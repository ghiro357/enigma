"use strict";
// The sources are in a closed block: a note must open it before the jump.
const blocco = document.querySelector(".fonti details");

function apri() {
  const voce = document.getElementById(location.hash.slice(1));
  if (!voce || !blocco.contains(voce)) return;
  blocco.open = true;
  voce.scrollIntoView();
}

document.addEventListener("click", (evento) => {
  if (evento.target.closest("a.nota")) blocco.open = true;
});
window.addEventListener("hashchange", apri);
apri();
