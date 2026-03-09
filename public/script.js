"use strict"

const midaCasella = 100
const numFiles = 3
const numColumnes = 3

let posicioActual = {
  fila: 0,
  columna: 0
}
let tauler = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 0]
]
let moviments = 0

function init() {
  const refCSSRoot = document.documentElement
  refCSSRoot.style.setProperty("--mida", midaCasella + "px")
  refCSSRoot.style.setProperty("--files", numFiles)
  refCSSRoot.style.setProperty("--columnes", numColumnes)

  const refTauler = document.getElementById("tauler")

  // CORREGIDO: i <= 8 para crear todas las piezas
  for (let i = 0; i <= 8; i++) {
    const refPeca = document.createElement("div")
    refPeca.classList.add("casella")
    refPeca.setAttribute("id", "peca-" + i)

    if (i === 0) {
      refPeca.classList.add("buida")
    } else {
      refPeca.textContent = i
      // CORREGIDO: Ruta relativa a la carpeta 'Imagenes'
      refPeca.style.backgroundImage = "url('../Imagenes/peca" + i + ".png')"
      refPeca.addEventListener("click", () => intentarMoure(i))
    }
    refTauler.appendChild(refPeca)
  }

  document.getElementById("btnReinici").addEventListener("click", reinicia)
  barreja()
}

function intentarMoure(valorPeca) {
  let fPeca, cPeca, fBuit, cBuit;

  for (let f = 0; f < numFiles; f++) {
    for (let c = 0; c < numColumnes; c++) {
      if (tauler[f][c] === valorPeca) { fPeca = f; cPeca = c; }
      if (tauler[f][c] === 0) { fBuit = f; cBuit = c; }
    }
  }

  const distancia = Math.abs(fPeca - fBuit) + Math.abs(cPeca - cBuit);

  if (distancia === 1) {
    tauler[fBuit][cBuit] = valorPeca;
    tauler[fPeca][cPeca] = 0;

    moviments++;
    actualitzaDOM();
    comprovaVictoria();
  }
}

function actualitzaDOM() {
  for (let f = 0; f < numFiles; f++) {
    for (let c = 0; c < numColumnes; c++) {
      const valor = tauler[f][c]
      const refPeca = document.getElementById("peca-" + valor)
      
      const posX = c * midaCasella
      const posY = f * midaCasella
      
      refPeca.style.transform = "translate(" + posX + "px, " + posY + "px)"
    }
  }
  document.getElementById("info").textContent = "Moviments: " + moviments
}

function barreja() {
  for (let i = 0; i < 100; i++) {
    const randomPeca = Math.floor(Math.random() * 8) + 1
    intentarMoure(randomPeca)
  }
  moviments = 0
  actualitzaDOM()
}

function reinicia() {
  tauler = [[1, 2, 3], [4, 5, 6], [7, 8, 0]]
  barreja()
}

function comprovaVictoria() {
  const victoria = [1, 2, 3, 4, 5, 6, 7, 8, 0]
  const actual = tauler.flat()
  if (actual.every((val, index) => val === victoria[index]) && moviments > 0) {
    document.getElementById("info").textContent = "¡Resolt en " + moviments + " moviments!"
  }
}