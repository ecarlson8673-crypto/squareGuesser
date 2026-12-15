// functions for mouse events on field
function mouseHover(i) {
    let target = i.currentTarget.id;
    document.getElementById(target).style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
}

document.addEventListener("mousedown", mouseDown);
function mouseDown(i) {
    // get the current id of the element pressed
    let target = i.currentTarget.id;
    document.getElementById(target).style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
    document.getElementById("ex").innerHTML = "Worked";
}