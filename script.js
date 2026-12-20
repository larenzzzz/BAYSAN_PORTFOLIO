document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Franco's Portfolio!");

    const navLinks = document.querySelectorAll('.navbar a');

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {

            const targetId = this.getAttribute('href');