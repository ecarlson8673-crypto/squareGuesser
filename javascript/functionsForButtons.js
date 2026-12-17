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
            color[i] = `rgb(${200}, ${200}, ${200})`;
            document.getElementById("fieldOne").appendChild(div);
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
        for (let i = 0; i < fieldWidth * fieldHeight; i++) {
            let div = document.createElement("div");
            div.classList.add("square");
            div.id = i;
            div.style.width = `${76}px`;
            div.style.height = `${76}px`;
            document.getElementById("fieldTwo").appendChild(div);
        }

        // color the diagonal tiles
        let k = 0;
        for (let i = 0; i < fieldHeight; i++) {
            for (let j = fieldWidth - 1; j > -1; j--) {
                if (k == 0) {
                    document.getElementById((i * fieldHeight) + j).style.backgroundColor = `rgb(${230}, ${200}, ${200})`;
                    color[(i * fieldHeight) + j] = `rgb(${230}, ${200}, ${200})`
                } else if (k == 1) {
                    document.getElementById((i * fieldHeight) + j).style.backgroundColor = `rgb(${200}, ${230}, ${200})`;
                    color[(i * fieldHeight) + j] = `rgb(${200}, ${230}, ${200})`;
                } else if (k == 2) {
                    document.getElementById((i * fieldHeight) + j).style.backgroundColor = `rgb(${200}, ${200}, ${230})`;
                    color[(i * fieldHeight) + j] = `rgb(${200}, ${200}, ${230})`;
                }

                // increase j
                if (k >= 2) {
                    k = 0;
                } else {
                    k++;
                }
            }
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

