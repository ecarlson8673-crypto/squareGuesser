{
    // randomize the squares based on the day
    let date = new Date().getDate();
    let day = new Date().getDay();
    document.getElementById("ex").innerHTML = "Date: " + date + " Day: " + day;
}