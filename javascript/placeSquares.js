function placeSquaresOne() {
    // get the number to randomize squares predictably
    let lessThan = threshold(fieldHeight * fieldWidth, fieldWidth * 2);

    // place the squares
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        square[i] = Number(number[i]) < lessThan;
    }

    // find how many squares are in each column
    let j = 0;
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (square[i] == true) {
            column[j]++;
        }
        // increase j
        if (j == fieldWidth - 1) {
            j = 0;
        } else {
            j++;
        }
    }
    
    // find how many squares are in each row
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (square[i] == true) {
            row[Math.floor(i / fieldHeight)]++;
        }
    }
    
    // display the values of the rows and columns
    let value = "\xa0";
    for (let i = 0; i < fieldWidth; i++) {
        value = value + "" + column[i] + "\xa0\xa0\xa0";
    }
    document.getElementById("topFieldOne").innerHTML = value;
    
    value = "";
    for (let i = 0; i < fieldHeight; i++) {
        value = value + "" + row[i] + "<br>";
    }
    document.getElementById("leftFieldOne").innerHTML = value;
}

function placeSquaresTwo() {
    // get the number to randomize squares predictably
    let lessThan = threshold(fieldHeight * fieldWidth, fieldWidth * 2);

    // place squares
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        square[i] = Number(number[i]) < lessThan;
    }

    // find how many squares are in each column
    let j = 0;
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (square[i] == true) {
            column[j]++;
        }
        // increase j
        if (j == fieldWidth - 1) {
            j = 0;
        } else {
            j++;
        }
    }

    // find how many squares are in each row
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (square[i] == true) {
            row[Math.floor(i / fieldHeight)]++;
        }
    }

    // how many squares are in diagonal rows
    j = 0;
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        let add = Math.floor(i / fieldWidth);

        if ((j + add) > (fieldWidth)) {
            if (square[i] == true) {
                diagonal[j + fieldWidth - 2]++;
            }
        } else {
            if (square[i] == true) {
                diagonal[j]++;
            }
        }

        // increase j
        if (j >= fieldWidth) {
            j = 0;
        } else {
            j++;
        }
    }

    // display the values of the rows and columns
    let value = "\xa0\xa0";
    for (let i = 0; i < fieldWidth; i++) {
        value = value + "" + column[i] + "\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0";
    }
    document.getElementById("topFieldTwo").innerHTML = value;
    
    value = "";
    for (let i = 0; i < fieldHeight; i++) {
        value = value + "" + row[i] + "<br><br>";
    }
    document.getElementById("leftFieldTwo").innerHTML = value;

    // display the values of the diagonal rows
    value = "\xa0\xa0";
    for (let i = fieldWidth; i < fieldWidth * 2 - 1; i++) {
        value = value + "" + diagonal[i] + "\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0";
    }
    document.getElementById("bottomFieldTwo").innerHTML = value;
    
    value = "";
    for (let i = 0; i < fieldHeight; i++) {
        value = diagonal[i] + "<br><br>" + value;
    }
    document.getElementById("rightFieldTwo").innerHTML = value;
}

function placeSquaresThree() {
    // find how many squares are in each column
    let j = 0;
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (square[i] == true) {
            column[j]++;
        }
        // increase j
        if (j == fieldWidth - 1) {
            j = 0;
        } else {
            j++;
        }
    }
    
    // find how many squares are in each row
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (square[i] == true) {
            row[Math.floor(i / fieldHeight)]++;
        }
    }
    
    // display the values of the rows and columns
    let value = "\xa0";
    for (let i = 0; i < fieldWidth; i++) {
        value = value + "" + column[i] + "\xa0\xa0\xa0";
    }
    document.getElementById("topFieldThree").innerHTML = value;
    
    value = "";
    for (let i = 0; i < fieldHeight; i++) {
        value = value + "" + row[i] + "<br>";
    }
    document.getElementById("leftFieldThree").innerHTML = value;

}

function placeSquaresFour() {
    // find how many squares are in each column
    let j = 0;
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (square[i] == true) {
            column[j]++;
        }
        // increase j
        if (j == fieldWidth - 1) {
            j = 0;
        } else {
            j++;
        }
    }

    // find how many squares are in each row
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (square[i] == true) {
            row[Math.floor(i / fieldHeight)]++;
        }
    }

    // how many squares are in diagonal rows
    j = 0;
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        let add = Math.floor(i / fieldWidth);

        if ((j + add) > (fieldWidth)) {
            if (square[i] == true) {
                diagonal[j + fieldWidth - 2]++;
            }
        } else {
            if (square[i] == true) {
                diagonal[j]++;
            }
        }

        // increase j
        if (j >= fieldWidth) {
            j = 0;
        } else {
            j++;
        }
    }

    // display the values of the rows and columns
    let value = "\xa0\xa0";
    for (let i = 0; i < fieldWidth; i++) {
        value = value + "" + column[i] + "\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0";
    }
    document.getElementById("topFieldFour").innerHTML = value;
    
    value = "";
    for (let i = 0; i < fieldHeight; i++) {
        value = value + "" + row[i] + "<br><br>";
    }
    document.getElementById("leftFieldFour").innerHTML = value;

    // display the values of the diagonal rows
    value = "\xa0\xa0";
    for (let i = fieldWidth; i < fieldWidth * 2 - 1; i++) {
        value = value + "" + diagonal[i] + "\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0";
    }
    document.getElementById("bottomFieldFour").innerHTML = value;
    
    value = "";
    for (let i = 0; i < fieldHeight; i++) {
        value = diagonal[i] + "<br><br>" + value;
    }
    document.getElementById("rightFieldFour").innerHTML = value;

}