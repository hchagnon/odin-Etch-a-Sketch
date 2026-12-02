let grid = 16;

let container = document.querySelector("#container");

// this first loop creates a row of grid-many divs to be placed on the screen horizontally (becasue of the 'container' id styling)
for (let row = 0; row < grid; row++) {
    let row = document.createElement("div");
    row.classList.add("row");

    // this second loop creates grid-many divs and places them inside the row (vertically, becasue of the 'row' class styling)
    for (let col = 0; col < grid; col++) {
        let square = document.createElement("div");
        square.classList.add("square");
        row.appendChild(square);
    }
    container.appendChild(row);
}

document.querySelectorAll(".square").forEach((element) => {
    element.addEventListener("mouseover", (event) => {
        event.target.style.backgroundColor = "orange";
        });
    });