const bases = ["A","B","C","D","E","F","G"];
const sharps = { A: "A#", B: null, C: "C#", D: "D#", E: null, F: "F#", G: "G#" };
const suffixes = ["", "m", "7", "m7"];

function loadChords(type) {
  const container = document.getElementById("chordContainer");
  if (!container) return;
  container.innerHTML = "";

  if (type === "normal") {
    bases.forEach(b => container.innerHTML += `<div class="chord">${b}</div>`);
  }
  else if (type === "m") {
    bases.forEach(b => container.innerHTML += `<div class="chord">${b}m</div>`);
  }
  else if (type === "7") {
    bases.forEach(b => container.innerHTML += `<div class="chord">${b}7</div>`);
  }
  else if (type === "m7") {
    bases.forEach(b => container.innerHTML += `<div class="chord">${b}m7</div>`);
  }
  else if (type === "sharp") {
    Object.values(sharps).forEach(sharp => {
      if (sharp) {
        suffixes.forEach(s => container.innerHTML += `<div class="chord">${sharp}${s}</div>`);
      }
    });
  }
}
