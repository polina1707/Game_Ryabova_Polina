document.getElementById("startBtn").addEventListener("click", () => {

    const nameInput = document.getElementById("playerName");
    const errorMessage = document.getElementById("errorMessage");

    const name = nameInput.value.trim();

    if (name.length < 1) {
        errorMessage.textContent = "Поле не должно быть пустым";
        return;
    }

    Storage.savePlayer(name);
    window.location.href = "menu.html";;
});
window.addEventListener("load", () => {

    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark-theme");
    }

});