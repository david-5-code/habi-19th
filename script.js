
/* =====================================
   GET ELEMENTS
===================================== */

const sections = [
    document.getElementById("cakeSection"),
    document.getElementById("bouquetSection"),
    document.getElementById("letterSection")
];

const candle = document.getElementById("candle");
const flame = document.getElementById("flame");

const cakeMessage = document.getElementById("cakeMessage");

const envelope = document.getElementById("envelope");

const heartsContainer = document.getElementById("hearts");


/* =====================================
   PAGE NAVIGATION
===================================== */

let currentSection = 0;

let isTransitioning = false;

function showSection(index) {

    if (index < 0 || index >= sections.length) {
        return;
    }

    if (isTransitioning) {
        return;
    }

    isTransitioning = true;

    sections.forEach(section => {
        section.classList.remove("active");
    });

    currentSection = index;

    sections[currentSection].classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Trigger section animations

    if (currentSection === 0) {
        startCandleAnimation();
    }

    if (currentSection === 2) {
        openEnvelopeAutomatically();
    }

    setTimeout(() => {
        isTransitioning = false;
    }, 1000);

}


/* =====================================
   RIGHT SIDE = NEXT
===================================== */

function nextSection() {

    if (currentSection < sections.length - 1) {

        showSection(currentSection + 1);

    }

}


/* =====================================
   LEFT SIDE = BACK
===================================== */

function previousSection() {

    if (currentSection > 0) {

        showSection(currentSection - 1);

    }

}


/* =====================================
   TOUCH SCREEN NAVIGATION
===================================== */

let touchStartX = 0;
let touchStartY = 0;

document.addEventListener("pointerdown", (event) => {

    touchStartX = event.clientX;
    touchStartY = event.clientY;

});


document.addEventListener("pointerup", (event) => {

    const moveX = Math.abs(event.clientX - touchStartX);
    const moveY = Math.abs(event.clientY - touchStartY);

    // Ignore scrolling and dragging
    if (moveX > 15 || moveY > 15) {
        return;
    }

    // Allow scrolling and reading the letter
    if (event.target.closest(".letter-paper")) {
        return;
    }

    const screenWidth = window.innerWidth;

    const tapPosition = event.clientX;

    // RIGHT HALF = NEXT SECTION
    if (tapPosition > screenWidth / 2) {

        nextSection();

    }

    // LEFT HALF = PREVIOUS SECTION
    else {

        previousSection();

    }

});


/* =====================================
   AUTOMATIC CANDLE ANIMATION
===================================== */

let candleStarted = false;

function startCandleAnimation() {

    // Candle enters the cake

    setTimeout(() => {

        candle.classList.add("insert");

    }, 700);


    // Light the candle after insertion

    setTimeout(() => {

        flame.classList.add("lit");

        cakeMessage.textContent =
            "Make a wish ❤️";

    }, 2500);

}

/* =====================================
   MANUAL ENVELOPE OPENING
===================================== */

let envelopeOpened = false;

function openEnvelopeAutomatically() {

    // Do nothing automatically
    return;

}

// Open or close only when the envelope is clicked
envelope.addEventListener("click", function (event) {

    event.stopPropagation();

    envelopeOpened = !envelopeOpened;

    if (envelopeOpened) {
        envelope.classList.add("open");
    } else {
        envelope.classList.remove("open");
    }

});


/* =====================================
   FLOATING HEARTS
===================================== */

const heartSymbols = [
    "♥",
    "♡",
    "💕",
    "💗",
    "💖"
];

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    heart.textContent =
        heartSymbols[
            Math.floor(Math.random() * heartSymbols.length)
        ];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 15 + 12) + "px";

    const duration = Math.random() * 5 + 6;

    heart.style.animationDuration =
        duration + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, duration * 1000);

}

setInterval(createHeart, 850);


/* =====================================
   IMAGE ERROR CHECKING
===================================== */

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

        console.error(
            "Image not found:",
            image.getAttribute("src")
        );

    });

});


/* =====================================
   INITIALIZE WEBSITE
===================================== */

window.addEventListener("load", () => {

    startCandleAnimation();

});



/* =====================================
   BACKGROUND MUSIC
   CAKE AND BOUQUET PAGES ONLY
===================================== */

const birthdayMusic = document.getElementById("birthdayMusic");

birthdayMusic.volume = 0.7;
birthdayMusic.loop = true;
birthdayMusic.autoplay = true;

let musicStarted = false;

function startBirthdayMusic() {

    if (musicStarted) return;

    birthdayMusic.play()
        .then(() => {
            musicStarted = true;
            console.log("Birthday music is playing!");
        })

}

// Attempt autoplay when website opens
window.addEventListener("load", () => {

    startBirthdayMusic();

});

// Fallback if browser blocks autoplay
document.addEventListener("pointerdown", () => {

    if (!musicStarted && currentSection !== 2) {
        startBirthdayMusic();
    }

}, { once: true });

function updateMusic() {

    if (currentSection === 0 || currentSection === 1) {

        if (musicStarted && birthdayMusic.paused) {
            birthdayMusic.play().catch(error => {
                console.log(error);
            });
        }

    } else {

        birthdayMusic.pause();
        birthdayMusic.currentTime = 0;

    }
}
function nextSection() {

    if (currentSection < sections.length - 1) {

        showSection(currentSection + 1);
        updateMusic();

    }

}

function previousSection() {

    if (currentSection > 0) {

        showSection(currentSection - 1);
        updateMusic();

    }

}



/* =====================================
   OPENING PHOTO SCREEN
===================================== */

const openingScreen = document.getElementById("openingScreen");

// Hide Cake Page while opening screen is visible
sections.forEach(section => {
    section.classList.remove("active");
});

// Show the opening picture first
openingScreen.addEventListener("click", function () {

    openingScreen.classList.add("hide");

    setTimeout(() => {

        openingScreen.style.display = "none";

        // Show Cake Page
        showSection(0);

    }, 1000);

});