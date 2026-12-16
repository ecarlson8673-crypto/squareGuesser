// the functions to make the buttons
{
    // field one
    /*document.getElementById("fieldOne").style.display = "none";
    document.getElementById("topFieldOne").style.display = "none";
    document.getElementById("leftFieldOne").style.display = "none";*/

    // make the field visable for easy daily challenge
    function easy() {
        /*document.getElementById("fieldOne").style.display = "flex";
        document.getElementById("leftFieldOne").style.display = "";
        document.getElementById("topFieldOne").style.display = "";*/
        document.getElementById("One").style.display = "";
        hide();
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