// =========================
// SCREEN TRANSITION
// =========================

function changeScreen(current, next) {

    const currentScreen =
        document.getElementById(current);

    const nextScreen =
        document.getElementById(next);


    currentScreen.classList.add("fade-out");


    setTimeout(() => {

        currentScreen.style.display = "none";

        currentScreen.classList.remove("fade-out");


        nextScreen.style.display = "flex";

        nextScreen.classList.add("fade-in");


        setTimeout(() => {

            nextScreen.classList.remove("fade-in");

        }, 700);

    }, 500);
}


// =========================
// SCREEN 1 → SCREEN 2
// =========================

function openSurprise() {

    const opening =
        document.querySelector(".opening-screen");

    const shinchan =
        document.getElementById("shinchan-screen");


    opening.classList.add("fade-out");


    setTimeout(() => {

        opening.style.display = "none";

        opening.classList.remove("fade-out");


        shinchan.style.display = "flex";

        shinchan.classList.add("fade-in");


        setTimeout(() => {

            shinchan.classList.remove("fade-in");

        }, 700);

    }, 500);
}


// =========================
// SCREEN 2 → SCREEN 3
// =========================

function nextScreen() {

    changeScreen(
        "shinchan-screen",
        "rakhi-screen"
    );

}


// =========================
// SCREEN 3 → SCREEN 4
// =========================

function chooseSister() {

    changeScreen(
        "rakhi-screen",
        "sister-screen"
    );

}


// =========================
// SCREEN 4 → SCREEN 5
// =========================

function selectSister(sister) {

    changeScreen(
        "sister-screen",
        "message-screen"
    );

}


// =========================
// SCREEN 5 → SCREEN 6
// =========================

function showMemories() {

    changeScreen(
        "message-screen",
        "surprise-screen"
    );

}


// =========================
// OPEN GIFT
// =========================

function openGift() {

    const gift =
        document.querySelector(".gift");

    const tapText =
        document.querySelector(".tap-text");

    const message =
        document.querySelector(".surprise-message");


    gift.style.display = "none";

    tapText.style.display = "none";

    message.style.display = "block";

}


// =========================
// SCREEN 6 → SCREEN 7
// =========================

function showFinal() {

    changeScreen(
        "surprise-screen",
        "final-screen"
    );

}


// =========================
// FLOATING HEARTS
// =========================

function createHeart() {

    const container =
        document.getElementById(
            "hearts-container"
        );


    const heart =
        document.createElement("div");


    heart.classList.add(
        "floating-heart"
    );


    heart.innerHTML =
        Math.random() > 0.5
        ? "❤️"
        : "💕";


    heart.style.left =
        Math.random() * 100 + "%";


    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";


    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";


    container.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 10000);

}


// Create a heart every 700ms

setInterval(createHeart, 700);