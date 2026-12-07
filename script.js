(() => {
    const cards = document.querySelectorAll(".card");
    const interactiveSelector = "a, button, input, select, textarea";

    function setExpanded(card, expanded) {
        card.classList.toggle("is-flipped", expanded);
        card.setAttribute("aria-expanded", String(expanded));
    }

    function toggleCard(card) {
        setExpanded(card, !card.classList.contains("is-flipped"));
    }

    cards.forEach((card) => {
        card.addEventListener("click", (event) => {
            // Links and buttons inside a card keep their normal behavior.
            if (event.target instanceof Element && event.target.closest(interactiveSelector)) {
                return;
            }

            toggleCard(card);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && card.classList.contains("is-flipped")) {
                event.preventDefault();
                setExpanded(card, false);

                if (event.target instanceof Element && event.target !== card) {
                    card.focus();
                }

                return;
            }

            if (event.target !== card) {
                return;
            }

            if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
                event.preventDefault();
                toggleCard(card);
            }
        });
    });
})();
