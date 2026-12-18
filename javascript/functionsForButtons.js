// the functions to make the buttons
// make the field one visable for easy daily challenge
function easy() {
    document.getElementById("One").style.display = "";
    hide();

    // create the tiles for field one
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        let div = document.createElement("div");
        div.classList.add("square");
        div.id = i;
        color[i] = `rgb(${200}, ${200}, ${200})`;
        document.getElementsByClassName("field")[0].appendChild(div);
    }

    // set which game is being played
    game = 1;

    // place the squares
    placeSquaresOne();
}

// make field two visable for hard daily challenge
function hard() {
    fieldWidth = 5;
    fieldHeight = 5;

    document.getElementById("Two").style.display = "";
    hide();
    // create the tiles for field two
    let k = 0;
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        let div = document.createElement("div");
        div.classList.add("square");
        div.id = i;
        div.style.width = `${76}px`;
        div.style.height = `${76}px`;
        // change color of the squares
        if (k == 0) {
            div.style.backgroundColor = `rgb(${230}, ${200}, ${200})`;
            color[i] = `rgb(${230}, ${200}, ${200})`
        } else if (k == 1) {
            div.style.backgroundColor = `rgb(${200}, ${230}, ${200})`;
            color[i] = `rgb(${200}, ${230}, ${200})`;
        } else if (k == 2) {
            div.style.backgroundColor = `rgb(${200}, ${200}, ${230})`;
            color[i] = `rgb(${200}, ${200}, ${230})`;
        }
        document.getElementsByClassName("field")[1].appendChild(div);

        // increase k
        if (k >= 2) {
            k = 0;
        } else {
            k++;
        }
    }

    // set which game is being played
    game = 2;

    // place the squares
    placeSquaresTwo();
}

// make the field three visable for easy
function easyRepeat() {
    document.getElementById("Three").style.display = "";
    hide();

    // create the tiles for field one
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        let div = document.createElement("div");
        div.classList.add("square");
        div.id = i;
        color[i] = `rgb(${200}, ${200}, ${200})`;
        document.getElementsByClassName("field")[2].appendChild(div);
    }

    // set which game is being played
    game = 3;

    // place the squares
    placeSquaresThree();
}

// make the field four visable for hard
function hardRepeat() {
    fieldWidth = 5;
    fieldHeight = 5;

    document.getElementById("Four").style.display = "";
    hide();
    // create the tiles for field two
    let k = 0;
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        let div = document.createElement("div");
        div.classList.add("square");
        div.id = i;
        div.style.width = `${76}px`;
        div.style.height = `${76}px`;
        // change color of the squares
        if (k == 0) {
            div.style.backgroundColor = `rgb(${230}, ${200}, ${200})`;
            color[i] = `rgb(${230}, ${200}, ${200})`
        } else if (k == 1) {
            div.style.backgroundColor = `rgb(${200}, ${230}, ${200})`;
            color[i] = `rgb(${200}, ${230}, ${200})`;
        } else if (k == 2) {
            div.style.backgroundColor = `rgb(${200}, ${200}, ${230})`;
            color[i] = `rgb(${200}, ${200}, ${230})`;
        }
        document.getElementsByClassName("field")[3].appendChild(div);

        // increase k
        if (k >= 2) {
            k = 0;
        } else {
            k++;
        }
    }

    // set which game is being played
    game = 4;

    // place the squares
    placeSquaresFour();
}

// hide welcome screen
function hide() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("easy").style.display = "none";
    document.getElementById("hard").style.display = "none";
    document.getElementById("easyRepeat").style.display = "none";
    document.getElementById("hardRepeat").style.display = "none";
}
