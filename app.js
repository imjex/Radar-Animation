const barContainer = document.querySelector(".barContainer");

let bars = [];

for (let i = 0; i <= 60; i++) {
  bars.push(`<span style="--i:${i};"><p></p></span>`);
}

barContainer.insertAdjacentHTML("afterbegin", bars.join(" "));
