// check if the player has won
{
    // check if the player has won every time the mouse is pressed
    document.addEventListener("mousedown", checkWin);
    function checkWin() {
        if (game == 1) {
            winOne();
        } else if (game == 2) {
            winTwo();
        }
    }
    function winOne() {
        let inColumn = [];
        for (let i = 0; i < fieldWidth; i++) {
            inColumn[i] = 0;
        }
        let j = 0;
        for (let i = 0; i < fieldWidth * fieldHeight; i++) {
            if (clicked[i] == true) {
                inColumn[j]++;
            }
            // increase j
            if (j == fieldWidth - 1) {
                j = 0;
            } else {
                j++; 
            }
        }
        let inRow = [];
        for (let i = 0; i < fieldHeight; i++) {
            inRow[i] = 0;
        }
        for (let i = 0; i < fieldWidth * fieldHeight; i++) {
            if (clicked[i] == true) {
                inRow[Math.floor(i / fieldHeight)]++;
            }
        }
    
        // check if there is enough squares in each row and column
        let won = true;
        for (let i = 0; i < fieldWidth; i++) {
            if (column[i] != inColumn[i]) {
                won = false;
            }
        }
        for (let i = 0; i < fieldHeight; i++) {
            if (row[i] != inRow[i]) {
                won = false;
            }
        }
    
        // tell the user they won
        if (won == true) {
            document.getElementById("ex").innerHTML = "You Won";
        }/* else {
            document.getElementById("ex").innerHTML = inColumn + " " + inRow;
        }*/

    }

    function winTwo() {
        // check if all the squares where correctly found
        let done = true;
        for (let i = 0; i < fieldWidth * fieldHeight; i++) {
            if (square[i] == true && clicked[i] == false || square[i] == false && clicked[i] == true) {
                done = false;
            }
        }

        if (done == true) {
            document.getElementById("ex").innerHTML = "You Won";
        }
    }
}