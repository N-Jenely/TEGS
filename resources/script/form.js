


const button = document.getElementById("send");

button.addEventListener("click", () => {
    alert("Your location is now being tracked.");

    setTimeout(alert, 2000, "Just joking. Your location is not being tracked.");
});

