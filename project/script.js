// =====================================
// ELEMENT
// =====================================

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const opening =
    document.getElementById("opening");

const welcome =
    document.getElementById("welcome");

const startBtn =
    document.getElementById("startBtn");

// =====================================
// POSISI TOMBOL
// =====================================

let moveX = 0;
let moveY = 0;

let targetX = 0;
let targetY = 0;


// =====================================
// MOUSE
// =====================================

let mouseX = 0;
let mouseY = 0;


document.addEventListener("mousemove", function(event) {

    mouseX = event.clientX;
    mouseY = event.clientY;

});


// =====================================
// TOMBOL MENGHINDAR
// =====================================

function avoidMouse() {

    const rect =
        noBtn.getBoundingClientRect();


    const centerX =
        rect.left + rect.width / 2;

    const centerY =
        rect.top + rect.height / 2;


    // Jarak tombol dengan mouse

    const dx =
        centerX - mouseX;

    const dy =
        centerY - mouseY;


    const distance =
        Math.sqrt(
            dx * dx +
            dy * dy
        );


    // Seberapa dekat mouse
    // sebelum tombol bergerak

    const dangerDistance = 140;


    if (
        distance < dangerDistance &&
        distance > 0
    ) {

        // Arah menjauh

        const directionX =
            dx / distance;

        const directionY =
            dy / distance;


        // Semakin dekat,
        // semakin jauh dia bergerak

        const power =
            (dangerDistance - distance)
            / dangerDistance;


        const amount =
            70 + power * 80;


        targetX +=
            directionX * amount;

        targetY +=
            directionY * amount;


        // Batasi supaya tidak keluar
        // terlalu jauh dari tempatnya

        targetX =
            Math.max(-140, Math.min(140, targetX));

        targetY =
            Math.max(-45, Math.min(45, targetY));

    }

}


// =====================================
// ANIMASI SMOOTH
// =====================================

function animate() {

    avoidMouse();


    // Gerakan perlahan menuju target

    moveX +=
        (targetX - moveX) * 0.08;

    moveY +=
        (targetY - moveY) * 0.08;


    noBtn.style.transform =
        `translate(
            calc(-50% + ${moveX}px),
            calc(-50% + ${moveY}px)
        )`;


    requestAnimationFrame(animate);

}


animate();


// =====================================
// KALAU KLIK AYUK
// =====================================

yesBtn.addEventListener("click", function() {

    opening.classList.add("hidden");

    welcome.classList.remove("hidden");

    createConfetti();

});


// =====================================
// CONFETTI
// =====================================

function createConfetti() {

    const symbols = [
        "✦",
        "♥",
        "✧",
        "★",
        "•"
    ];


    for (let i = 0; i < 70; i++) {

        const confetti =
            document.createElement("div");


        confetti.innerHTML =
            symbols[
                Math.floor(
                    Math.random() * symbols.length
                )
            ];


        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.top = "-20px";

        confetti.style.fontSize =
            Math.random() * 15 + 10 + "px";

        confetti.style.zIndex = "999";

        confetti.style.pointerEvents = "none";


        document.body.appendChild(confetti);


        const duration =
            Math.random() * 2000 + 2000;


        confetti.animate(
            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",

                    opacity: 1
                },

                {
                    transform:
                        `translateY(${window.innerHeight + 100}px)
                         rotate(720deg)`,

                    opacity: 0
                }
            ],
            {
                duration: duration,

                easing:
                    "cubic-bezier(.2,.8,.3,1)"
            }
        );


        setTimeout(
            () => confetti.remove(),
            duration
        );

    }

}


// =====================================
// MASUK KE CV
// =====================================

startBtn.addEventListener("click", function() {

    window.location.href = "cv.html";

});