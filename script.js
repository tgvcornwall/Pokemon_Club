// TODO: Write JavaScript here for:
// - Asking the user for a theme
// Check if a theme has already been saved

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    document.body.classList.add(savedTheme + "-mode");
} else {
    let themeChoice = prompt("Would you prefer Light or Dark mode?");

    themeChoice = themeChoice.toLowerCase();

    document.body.classList.add(themeChoice + "-mode");

    localStorage.setItem("theme", themeChoice);
}



// - Toggle button behavior
const toggleButton = document.querySelector("#themeToggle");

toggleButton.addEventListener("click", function() {

    if (document.body.classList.contains("dark-mode")) {

        document.body.classList.remove("dark-mode");
        document.body.classList.add("light-mode");

        localStorage.setItem("theme", "light");

    } else {

        document.body.classList.remove("light-mode");
        document.body.classList.add("dark-mode");

        localStorage.setItem("theme", "dark");
    }
});







