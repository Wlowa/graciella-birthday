
/* =================================
   PERSONALIZATION
================================= */

// GANTI BAGIAN INI SEBELUM MENGIRIM

const CONFIG = {
    name: "Graciella Edinda Jotam",

    // Tambahkan nama panggilan di sini
    signature: "Your Boyfriend, Andrew Samuel"
};


/* =================================
   ELEMENTS
================================= */

const intro = document.getElementById("intro");
const main = document.getElementById("main");

const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");

const letterBtn = document.getElementById("letterBtn");
const personalLetter = document.getElementById("personalLetter");

const surpriseBtn = document.getElementById("surpriseBtn");
const finalMessage = document.getElementById("finalMessage");

const floating = document.getElementById("floating");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");


/* =================================
   PERSONALIZATION SETUP
================================= */

document.getElementById("heroName").textContent = CONFIG.name;
document.getElementById("letterName").textContent = CONFIG.name;

document.querySelector(".card-signature").textContent =
    CONFIG.signature;


/* =================================
   OPEN ENVELOPE
================================= */

openBtn.addEventListener("click", () => {

    envelope.classList.add("open");

    openBtn.disabled = true;
    openBtn.textContent = "Opening your surprise... ♡";

    setTimeout(() => {

        intro.classList.add("hidden");
        main.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Birthday confetti
        launchConfetti(45);

        // Initial floating decorations
        for (let i = 0; i < 15; i++) {
            setTimeout(createFloating, i * 150);
        }

    }, 900);

});


/* =================================
   FLOATING DECORATIONS
================================= */

function createFloating() {

    const item = document.createElement("span");

    item.className = "float-item";

    const symbols = [
        "♡", "♥", "✦", "✿", "💕", "✨"
    ];

    item.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    item.style.left = Math.random() * 100 + "vw";
    item.style.fontSize = (15 + Math.random() * 20) + "px";

    const duration = 4 + Math.random() * 4;

    item.style.animationDuration = duration + "s";

    floating.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, duration * 1000);

}


// Continuous decoration
setInterval(() => {

    if (!main.classList.contains("hidden")) {
        createFloating();
    }

}, 1300);


/* =================================
   PERSONAL LETTER
================================= */

letterBtn.addEventListener("click", () => {

    const isHidden = personalLetter.classList.contains("hidden");

    personalLetter.classList.toggle("hidden");

    letterBtn.textContent = isHidden
        ? "Close my letter ♡"
        : "Read my letter 💗";

    if (isHidden) {

        setTimeout(() => {

            personalLetter.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 100);

        launchConfetti(12);

    }

});


/* =================================
   PHOTO GALLERY LIGHTBOX
================================= */

const photos = document.querySelectorAll(".polaroid img");

photos.forEach(photo => {

    photo.addEventListener("click", () => {

        lightboxImage.src = photo.src;

        lightbox.classList.remove("hidden");

    });

});


function closePhoto() {

    lightbox.classList.add("hidden");
    lightboxImage.src = "";

}


closeLightbox.addEventListener("click", closePhoto);

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closePhoto();
    }

});


document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closePhoto();
    }

});


/* =================================
   FINAL SURPRISE
================================= */

surpriseBtn.addEventListener("click", () => {

    surpriseBtn.classList.add("hidden");

    finalMessage.classList.remove("hidden");

    launchConfetti(100);

    for (let i = 0; i < 30; i++) {
        setTimeout(createFloating, i * 100);
    }

});


/* =================================
   CONFETTI EFFECT
================================= */

function launchConfetti(amount) {

    const symbols = ["🎉", "💗", "✨", "🌸", "💕", "🎀"];

    for (let i = 0; i < amount; i++) {

        const confetti = document.createElement("span");

        confetti.className = "float-item";

        confetti.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.fontSize = (15 + Math.random() * 20) + "px";

        const duration = 3 + Math.random() * 3;

        confetti.style.animationDuration = duration + "s";

        floating.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);

    }

}
