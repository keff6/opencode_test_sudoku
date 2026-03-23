// Select the Sudoku grid container in the HTML
const sudokuGrid = document.getElementById("sudoku-grid");

// Function to dynamically create a 9x9 Sudoku grid
function createSudokuGrid() {
    // Clear the grid first (in case it's re-rendered)
    sudokuGrid.innerHTML = '';

    // Loop through 81 cells
    for (let i = 0; i < 81; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        // Add a unique id to each cell in row-col form
        cell.id = `cell-${Math.floor(i / 9)}-${i % 9}`;
        // Make cells editable (optional, for user input)
        cell.contentEditable = true;
        // Append the cell into the grid container
        sudokuGrid.appendChild(cell);
    }
}

// Call the function on page load
createSudokuGrid();