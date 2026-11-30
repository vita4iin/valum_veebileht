// Autor: Rasmus Kessel
// All olev kood saadab kasutaja konsooli tervituse

document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".button");
    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            console.log("Liigud järgmisele veebilehele:", button.textContent.trim());
        });

    });

});