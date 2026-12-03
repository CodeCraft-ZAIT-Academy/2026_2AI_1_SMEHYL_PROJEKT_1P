function selectOption(button, image) {
    document.querySelectorAll("button.selected").forEach(btn => {
        btn.classList.remove("selected");
    });

    button.classList.add("selected");
    document.getElementById("preview").src = image;
}