function squarePosition() {
    // randomize the squares based on the date
    let currentDate = new Date();
    let date = currentDate.getDate();
    let day = currentDate.getDay();
    let month = currentDate.getMonth();
    let year = currentDate.getFullYear();

    let working1 = Math.sin(date * year) + "";
    let working2 = Math.cos(day / month * date) + "";
    let number = working1 + "" + working2;
    number = number.replaceAll(".", "").replaceAll("-", "");
    
    document.getElementById("ex").innerHTML = number;
}