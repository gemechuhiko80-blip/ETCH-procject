const container = document.querySelector("#container");
const button = document.querySelector("#new-grid");
const GRID_WIDTH = 960; // must match the width in style.css

// Build a grid with "size" squares on each side
function createGrid(size) {
  container.innerHTML = ""; // remove the old grid
  const squareSize = GRID_WIDTH / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;
    square.addEventListener("mouseenter", colorSquare);
    container.appendChild(square);
  }
}

// Random whole number from 0 to 255
function randomValue() {
  return Math.floor(Math.random() * 256);
}

// Runs every time the mouse enters a square
function colorSquare(event) {
  const square = event.target;

  // How many times was this square visited? (maximum 10)
  let visits = Number(square.dataset.visits || 0);
  visits = Math.min(visits + 1, 10);
  square.dataset.visits = visits;

  const r = randomValue();
  const g = randomValue();
  const b = randomValue();
  const opacity = visits / 10; // 0.1, 0.2, ... 1.0

  square.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

button.addEventListener("click", () => {
  const answer = prompt("Squares per side? (1 to 100)");
  if (answer === null) return; // user pressed Cancel

  const size = Number(answer);
  if (!Number.isInteger(size) || size < 1 || size > 100) {
    alert("Please enter a whole number from 1 to 100.");
    return;
  }

  createGrid(size);
});

createGrid(16); // first grid when the page opens