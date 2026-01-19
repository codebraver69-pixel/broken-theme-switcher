const button = document.getElementById("toggle");
//the id is toggle not toggle
const body=document.querySelector("body");
//it is body not bod
button.addEventListener("click",toggleTheme);

function toggleTheme(){
    //there should be() after the function name
    body.classList.toggle("dark")
}