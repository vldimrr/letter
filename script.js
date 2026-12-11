
const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const intro = document.getElementById("intro");
const letter = document.getElementById("letter");
const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

let opened = false;

function openLetter() {
    if (opened) return;

    opened = true;
    envelope.classList.add("open");

    openBtn.style.opacity = "0";
    openBtn.style.pointerEvents = "none";

    setTimeout(() => {
        intro.style.opacity = "0";
        intro.style.transform = "translateY(-30px)";

        setTimeout(() => {
            intro.style.display = "none";
            letter.classList.add("show");
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }, 600);
    }, 1000);
}

openBtn.addEventListener("click", openLetter);
envelope.addEventListener("click", openLetter);

surpriseBtn.addEventListener("click", () => {
    surprise.classList.toggle("show");

    if (surprise.classList.contains("show")) {
        surpriseBtn.textContent = "You deserve it ♡";
        surprise.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    } else {
        surpriseBtn.textContent = "One more thing...";
    }
});

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");

    heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.animationDuration = (6 + Math.random() * 6) + "s";
    heart.style.opacity = Math.random() * 0.5 + 0.2;

    document.querySelector(".hearts-container").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);
}

setInterval(createHeart, 700);
