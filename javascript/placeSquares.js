function placeSquaresOne() {
    // randomly place squares
    let square = [];
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (i < fieldWidth * 3) {
            square[i] = true;
        } else {
            square[i] = false;
        }
    }
    // randomize square position
    for (let i = square.length - 1; i > 0; i--) {
        let j = Math.round(Math.random() * (i + 1));
        [square[i], square[j]] = [square[j], square[i]];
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
    // randomly place squares
    let square = [];
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        if (i < fieldWidth * 3) {
            square[i] = true;
        } else {
            square[i] = false;
        }
    }
    // randomize square position
    for (let i = square.length - 1; i > 0; i--) {
        let j = Math.round(Math.random() * (i + 1));
        [square[i], square[j]] = [square[j], square[i]];
    }
    
    // for testing
    for (let i = 0; i < square.length; i++) {
        if (square[i] == true) {
            document.getElementById(i).style.backgroundColor = "black";
        }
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
    let test = "";
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        let add = Math.floor(i / fieldWidth);

        //test = test + " " + add;

        if ((j + add) > (fieldWidth)) {
            if (square[i] == true) {
                diagonal[j + fieldWidth - 2]++;
            }
            test = test + " " + (j + fieldWidth);
        } else {
            if (square[i] == true) {
                diagonal[j]++;
            }
            test = test + " " + j;
        }

        // increase j
        if (j >= fieldWidth) {
            j = 0;
        } else {
            j++;
        }
    }

    // display the values of the rows and columns
    let value = "\xa0";
    for (let i = 0; i < fieldWidth; i++) {
        value = value + "" + column[i] + "\xa0\xa0\xa0";
    }
    document.getElementById("topFieldTwo").innerHTML = value;
    
    value = "";
    for (let i = 0; i < fieldHeight; i++) {
        value = value + "" + row[i] + "<br>";
    }
    document.getElementById("leftFieldTwo").innerHTML = value;

    // display the values of the diagonal rows
    value = "\xa0";
    for (let i = fieldWidth; i < fieldWidth * 2 - 1; i++) {
        value = value + "" + diagonal[i] + "\xa0\xa0\xa0";
    }
    document.getElementById("bottomFieldTwo").innerHTML = value;
    
    value = "";
    for (let i = 0; i < fieldHeight; i++) {
        value = diagonal[i] + "<br>" + value;
    }
    document.getElementById("rightFieldTwo").innerHTML = value;

    document.getElementById("ex").innerHTML = diagonal + "<br>" + test;
}