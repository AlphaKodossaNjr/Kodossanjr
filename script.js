const themeButton = document.querySelector("#theme-toggle");

// Récupérer le thème enregistré
const savedTheme = localStorage.getItem("theme");

// Appliquer le thème enregistré au chargement
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeButton.textContent = "Mode sombre";
} else {
    themeButton.textContent = "Mode clair";
}

// Changer de thème au clic
if (themeButton) {

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "Mode sombre";
            localStorage.setItem("theme", "light");
        } else {
            themeButton.textContent = "Mode clair";
            localStorage.setItem("theme", "dark");
        }

    });

}
