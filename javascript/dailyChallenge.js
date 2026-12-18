{
    // randomize the squares based on the day
    let currentDate = new Date();
    let date = currentDate.getDate();
    let day = currentDate.getDay();
    let month = currentDate.getMonth();
    let year = currentDate.getFullYear();
    let working = Math.sin(date * year) + "";
    working = working.replace(".", "");
    let working2 = Math.cos(day / month) + "";
    working2 = working2.replace(".", "");
    let number = working + "" + working2;
    document.getElementById("ex").innerHTML = number;
}