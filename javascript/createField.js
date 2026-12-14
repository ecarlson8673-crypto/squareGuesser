{
    // create the tiles for the field
    for (let i = 0; i < fieldWidth * fieldHeight; i++) {
        let div = document.createElement("div");
        div.classList.add("square");
        div.id = i;
        //div.addEventListener("mouseover", mouseHover);
        //div.addEventListener("onmousedown", mouseDown);
        document.getElementById("field").appendChild(div);
    }
}