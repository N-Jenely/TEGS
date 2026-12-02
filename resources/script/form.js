


const button = document.getElementById("send");

button.addEventListener("click", () => {
    alert("Your location is now being tracked.");

    setTimeout(alert("Just joking. Your location is not being tracked."), 2000 );
});

