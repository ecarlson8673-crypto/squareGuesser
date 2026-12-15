// functions for mouse events on field
function mouseHover(i) {
    let target = i.currentTarget.id;
    document.getElementById(target).style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
}

document.addEventListener("mousedown", mouseDown);
function mouseDown(event) {
    // get the current id of the element pressed
    let currentID = event.target.id || "No ID";
    if (currentID != "No ID" && currentID.search(/[a-z]/gi) == -1) {
        if (clicked[Number(currentID)] == false) {
            document.getElementById(currentID).style.backgroundColor = `rgb(${90}, ${120}, ${225})`;
        } else {
            document.getElementById(currentID).style.backgroundColor = `rgb(${200}, ${200}, ${200})`;
        }
        clicked[Number(currentID)] = !clicked[Number(currentID)];
    }
    document.getElementById("ex").innerHTML = Number(currentID) + " " + typeof Number(currentID);
}