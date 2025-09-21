// Priority red-over-blue cells
const redPriority = new Set([73, 159, 168, 177, 186]);

// Fixed red cells
const redCells = new Set([
  15, 24, 33, 42, 51, 62, 73, 84, 95, 106,
  117, 128, 139, 150, 159, 168, 177, 186
]);

// Fixed blue cells
const blueCells = new Set([
  12, 19, 23, 28, 34, 37, 45, 46, 55, 56,
  64, 67, 73, 78, 82, 89, 93, 98, 104, 107,
  115, 116, 125, 126, 134, 137, 143, 148,
  152, 159, 163, 168, 174, 177, 185, 186
]);

// Generate grid with numbers
export function generateGrid(rows, cols) {
  let grid = [];
  let num = 1;
  for (let r = 0; r < rows; r++) {
    let row = [];
    for (let c = 0; c < cols; c++) {
      let color = getCellColor(r, rows);

      if (redPriority.has(num)) {
        // Red has priority here
        color = "red";
      } else if (redCells.has(num)) {
        color = "red";
      } else if (blueCells.has(num)) {
        color = "blue";
      }

      row.push({ number: num++, color });
    }
    grid.push(row);
  }
  return grid;
}

// Rule: top & bottom rows = green
function getCellColor(r, rows) {
  if (r === 0 || r === rows - 1) return "#00ff00";
  return "black";
}

// Move red cells straight down (with wrap + priority logic)
export function moveRedCells(grid) {
  let rows = grid.length;
  let cols = grid[0].length;
  let newGrid = grid.map(row => row.map(cell => ({ ...cell })));

  for (let r = rows - 2; r >= 1; r--) { // skip top & bottom
    for (let c = 0; c < cols; c++) {
      if (grid[r][c].color === "red") {
        let num = grid[r][c].number;

        // Restore blue if this was a priority overlap cell
        if (redPriority.has(num) || blueCells.has(num)) {
          newGrid[r][c].color = "blue";
        } else {
          newGrid[r][c].color = "black";
        }

        // Move down or wrap to top
        if (r + 1 < rows - 1) {
          newGrid[r + 1][c].color = "red";
        } else {
          // Wrap to top
          let targetNum = newGrid[1][c].number;
          if (redPriority.has(targetNum)) {
            // Force red first
            newGrid[1][c].color = "red";
          } else {
            newGrid[1][c].color = "red";
          }
        }
      }
    }
  }

  return newGrid;
}
