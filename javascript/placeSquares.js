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
    for (let i = square.length() - 1; i > 0; i--) {
        let j = math.round(math.random() * (i + 1));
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
            row[math.round(i / (fieldWidth - 1))] += 1;
        }
    }

    document.getElementById("ex").innerHTML = column + " " + row;
}