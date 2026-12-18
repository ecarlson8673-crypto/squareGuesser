{
    // randomize the squares based on the date
    let currentDate = new Date();
    let date = currentDate.getDate();
    let day = currentDate.getDay();
    let month = currentDate.getMonth();
    let year = currentDate.getFullYear();
    
    let working1 = Math.sin(date * year) + "";
    let working2 = Math.cos(day / month * date) + "";
    let working3 = (Math.PI * date * day * month) + "";
    let working4 = (Math.E * month * year * day) + "";
    let working5 = (Math.log10(date * month)) + "";
    number = working1 + "" + working2 + "" + working3 + "" + working4 + "" + working5;
    number = number.replaceAll(".", "").replaceAll("-", "");
}

function threshold(lengthOfNumber, goalNumber) {
    let numberOfSquares = 0;
    let i = 0;
    let numberHere = number.substring(0, lengthOfNumber - 1);
    while (numberOfSquares < goalNumber) {
        if (i == 0) {
            numberOfSquares = numberHere.match(/[0]/gi).length;
        } else if (i == 1) {
            numberOfSquares = numberHere.match(/[0-1]/gi).length;
        } else if (i == 2) {
            numberOfSquares = numberHere.match(/[0-2]/gi).length;
        } else if (i == 3) {
            numberOfSquares = numberHere.match(/[0-3]/gi).length;
        } else if (i == 4) {
            numberOfSquares = numberHere.match(/[0-4]/gi).length;
        } else if (i == 5) {
            numberOfSquares = numberHere.match(/[0-5]/gi).length;
        } else if (i == 6) {
            numberOfSquares = numberHere.match(/[0-6]/gi).length;
        } else if (i == 7) {
            numberOfSquares = numberHere.match(/[0-7]/gi).length;
        }
        i++;

        // make sure we do not get stuck in a infinite loop
        if (i > 7) {
            break;
        }
    }

    return i;
}