// the functions to make the buttons
{
    // make the field visable for easy daily challenge
    function easy() {
        hide();
        document.getElementById("fieldOne").style.display = "";
        document.getElementById("leftFieldOne").style.display = "";
        document.getElementById("topFieldOne").style.display = "";
    }

    function hard() {
        hide();
    }

    // hide welcome screen
    function hide() {
        document.getElementById("welcome").style.display = "none";
        document.getElementById("easy").style.display = "none";
        document.getElementById("hard").style.display = "none";
    }
}