{
    // create the tiles for the field
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        let div = document.createElement("div");
        div.classList.add("square");
        div.id = i;
        div.onmouseover(mouseHover);
        div.onmousedown(mouseDown);
        document.getElementById("field").appendChild(div);
    }
}