// functions for mouse events on field
function mouseHover(i) {
    let target = i.currentTarget.id;
    document.getElementById(target).style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
}

function mouseDown(i) {
    let target = i.currentTarget.id;
    document.getElementById(target).style.backgroundColor = `rgb(${0}, ${0}, ${0})`;
}