const navlist = document.getElementById("list");
const hamburger = document.getElementById("burger");


hamburger.addEventListener("click", () => { 
    navlist.classList.toggle("navlist-active");

})