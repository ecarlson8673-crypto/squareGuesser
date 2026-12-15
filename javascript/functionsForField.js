// functions for mouse events on field
function mouseHover(i) {
    let target = i.currentTarget.id;
    document.getElementById(target).style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
}

document.addEventListener("mousedown", mouseDown);
function mouseDown(event) {
    // get the current id of the element pressed
    let currentID = event.target.id || "No ID";
    if (currentID != "No ID" && Number(currentID) != "NaN") {
        document.getElementById(currentID).style.backgroundColor = `rgb(${90}, ${120}, ${225})`;
    }
    document.getElementById("ex").innerHTML = currentID + " " + typeof Number(currentID);
}