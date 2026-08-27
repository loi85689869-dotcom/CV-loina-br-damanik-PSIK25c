const cards = document.querySelectorAll(".world-card");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        const title = card.querySelector("h3").textContent.trim();
        console.log("Kamu klik:", title);
    });
});