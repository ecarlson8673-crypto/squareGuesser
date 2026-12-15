{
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
            column[j] += 1;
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
            row[Math.floor((i + 1) / fieldWidth)] += 1;
        }
    }

    // display the values of the rows and columns
    let value = "\xa0";
    for (let i = 0; i < fieldWidth; i++) {
        value = value + "" + column[i] + "\xa0\xa0\xa0";
    }
    document.getElementById("topField").innerHTML = value;
    
    value = "";
    for (let i = 0; i < fieldHeight; i++) {
        value = value + "" + row[i] + "<br>";
    }
    document.getElementById("leftField").innerHTML = value;

    document.getElementById("ex").innerHTML = column + " " + row;
}