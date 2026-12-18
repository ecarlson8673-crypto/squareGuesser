// check if the player has won
{
    // check if the player has won every time the mouse is pressed
    document.addEventListener("mousedown", checkWin);
    function checkWin() {
        if (game == 1 || game == 3) {
            winOneThree();
        } else if (game == 2 || game == 4) {
            winTwoFour();
        }
    }
    function winOneThree() {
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

    function winTwoFour() {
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

        // check diagonal squares
        j = 0;
        let inDiagonal = [];
        for (let i = 0; i < fieldWidth + fieldHeight - 1; i++) {
            inDiagonal[i] = 0;
        }

        for (let i = 0; i < fieldWidth * fieldHeight; i++) {
            let add = Math.floor(i / fieldWidth);

            if ((j + add) > (fieldWidth)) {
                if (clicked[i] == true) {
                    inDiagonal[j + fieldWidth - 2]++;
                }
            } else {
                if (clicked[i] == true) {
                    inDiagonal[j]++;
                }
            }

            // increase j
            if (j >= fieldWidth) {
                j = 0;
            } else {
                j++;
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

        // check diagonal
        for (let i = 0; i < fieldHeight + fieldWidth - 1; i++) {
            if (inDiagonal[i] != diagonal[i]) {
                won = false;
            }
        }
        document.getElementById("ex").innerHTML = inDiagonal + " " + diagonal;
    
        // tell the user they won
        if (won == true) {
            document.getElementById("ex").innerHTML = "You Won";
        }
    }
}