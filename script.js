let gridSize = 16;
let color;

let container = document.querySelector("#container");
let changeGridSize = document.querySelector("#change-grid-size");
changeGridSize.addEventListener("click", () => getUserInput());

// button to clear the sketch pad, keep current grid size
let clrGrid = document.querySelector("#clr-grid");
clrGrid.addEventListener("click", () => clearSketchPad());

let defaultTiles = document.querySelector("#default-tiles");
defaultTiles.addEventListener("click", () => {
    container.replaceChildren();
    clearSketchPad();
    initializeSketchPad(gridSize);
});

let rgbTiles = document.querySelector("#rgb-tiles");
rgbTiles.addEventListener("click", () => {
    container.replaceChildren();
    clearSketchPad();
    initializeSketchPad(gridSize, "rgb");
});

let progressiveTiles = document.querySelector("#progressive-tiles");
progressiveTiles.addEventListener("click", () => {
    container.replaceChildren();
    clearSketchPad();
    initializeSketchPad(gridSize, "progressive-darkening");
});

initializeSketchPad(gridSize, color);
function initializeSketchPad(gridSize, color) {
    generateSketchPad(gridSize);
    setTileColor(color);
}

function getUserInput() {
    let valid = false;

    while (!valid) {
        gridSize = prompt("Enter value for sketchpad grid size. Maximum grid size is 100 squares per side.");
        if (gridSize <= 100 && gridSize > 0) {
            valid = true;
        }
    }
    container.replaceChildren();
    initializeSketchPad(gridSize, color);
}

// empty the container of all child elements and remove class 'visited' so that tiles can be colored again
function clearSketchPad() {
    document.querySelectorAll(".square").forEach((element) => {
        element.classList.remove("visited");
        element.style.backgroundColor = "white";
    });
}

function setTileColor(color) {
    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    switch (color) {
        case "rgb":
            document.querySelectorAll(".square").forEach((element) => {
                element.addEventListener("mouseover", (event) => {
                    let randomColor = [randomInt(0, 255), randomInt(0, 255), randomInt(0, 255)];
                    if (!event.target.classList.contains("visited")) {
                        event.target.style.backgroundColor = `rgb(${randomColor[0]}, ${randomColor[1]}, ${randomColor[2]})`;
                        event.target.classList.add("visited");
                    }
                });
            });
            break;
        case "progressive-darkening":
            document.querySelectorAll(".square").forEach((element) => {
                let count = 1;
                element.addEventListener("mouseover", (event) => {
                    if (count <= 10) {
                        event.target.style.backgroundColor = `rgb(0 0 0 / ${count * 10}%)`;
                        count++;
                        console.log(count);
                    }
                });
            });
            break;
        default:
            document.querySelectorAll(".square").forEach((element) => {
                element.addEventListener("mouseover", (event) => {
                    event.target.style.backgroundColor = "orange";
                });
            });
    }
}

function generateSketchPad(gridSize) {
    // this first loop creates a row of grid-many divs to be placed on the screen horizontally (becasue of the 'container' id styling)
    for (let row = 0; row < gridSize; row++) {
        let row = document.createElement("div");
        row.classList.add("row");

        // this second loop creates grid-many divs and places them inside the row (vertically, becasue of the 'row' class styling)
        for (let col = 0; col < gridSize; col++) {
            let square = document.createElement("div");
            square.classList.add("square");
            row.appendChild(square);
        }
        container.appendChild(row);
    }
}

