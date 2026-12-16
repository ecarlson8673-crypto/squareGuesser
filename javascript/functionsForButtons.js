// the functions to make the buttons
{
    // make the field one visable for easy daily challenge
    function easy() {
        document.getElementById("One").style.display = "";
        hide();

        // create the tiles for field one
        for (let i = 0; i < fieldWidth * fieldHeight; i++) {
            let div = document.createElement("div");
            div.classList.add("square");
            div.id = i;
            document.getElementById("fieldOne").appendChild(div);
        }

        // set which game is being played
        game = 1;

        // place the squares
        placeSquaresOne();
    }

    // make field two visable for hard daily challenge
    function hard() {
        document.getElementById("Two").style.display = "";
        hide();
        // create the tiles for field two
        for (let i = 0; i < fieldWidth * fieldHeight; i++) {
            let div = document.createElement("div");
            div.classList.add("square");
            div.id = i;
            document.getElementById("fieldTwo").appendChild(div);
        }

        // set which game is being played
        game = 2;

        // place the squares
        placeSquaresTwo();
    }

    // hide welcome screen
    function hide() {
        document.getElementById("welcome").style.display = "none";
        document.getElementById("easy").style.display = "none";
        document.getElementById("hard").style.display = "none";
    }
}

