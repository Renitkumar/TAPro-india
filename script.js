
document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".social-card");

    cards.forEach(function (card) {

        card.addEventListener("click", function (event) {

            // Handle only buttons with empty links
            if (card.dataset.placeholder === "true") {

                event.preventDefault();

                alert("Facebook link coming soon!");

            }

        });

    });

    console.log("TAPRO India website loaded successfully!");

});
