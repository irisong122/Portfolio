// scroll behavior
var header = document.getElementById("header");
var headerPosition = header.offsetHeight;

var navBar = document.getElementById("navigation");

function scrollBehavior() {
    if (window.pageYOffset >= headerPosition) {
        navBar.classList.add("sticky");
    } else {
        navBar.classList.remove("sticky");
    }
}

window.onscroll = function() {scrollBehavior()};

// modal
var modal = document.getElementsByClassName("modal-content");

var projButtons = document.getElementsByClassName("project");

var closeButtons = document.getElementsByClassName("close");

for (let i = 0; i < projButtons.length; i++) {
    projButtons[i].onclick = function() {
        modal[i].style.display = "block";
    }

    closeButtons[i].onclick = function() {
        modal[i].style.display = "none";
    }
}

