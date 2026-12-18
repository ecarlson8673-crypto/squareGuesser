{
    // randomize the squares based on the day
    let currentDate = new Date();
    let date = currentDate.getDate();
    let day = currentDate.getDay();
    let month = currentDate.getMonth();
    let year = currentDate.getFullYear();
    document.getElementById("ex").innerHTML = "Date: " + date + " Day: " + day + " Month: " + month + " Year: " + year;
}