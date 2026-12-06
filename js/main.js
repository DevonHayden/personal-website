// ===== ALL PAGES =====

// Keep the year in the footer up to date automatically.
document.querySelectorAll(".year").forEach(function (span) {
    span.textContent = new Date().getFullYear();
});


// ===== HOME PAGE: game-style menu =====
// Arrow keys move the selection up and down, and Enter opens it,
// just like a game's title menu. The mouse works too.

const menu = document.querySelector(".home-page .links");

if (menu) {
    const options = Array.from(menu.querySelectorAll("a"));
    let selected = -1; // nothing is selected until you press a key or hover

    function select(index, moveFocus) {
        // wrap around: going up from the first option lands on the last one
        selected = (index + options.length) % options.length;

        options.forEach(function (option) {
            option.classList.remove("selected");
        });
        options[selected].classList.add("selected");

        // focus the link so pressing Enter opens it
        if (moveFocus) {
            options[selected].focus();
        }
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
            event.preventDefault(); // stop the page from scrolling
            select(selected + 1, true);
        }
        if (event.key === "ArrowUp") {
            event.preventDefault();
            select(selected - 1, true);
        }
    });

    options.forEach(function (option, index) {
        option.addEventListener("mouseenter", function () {
            select(index, false);
        });
    });
}


// ===== PROJECTS PAGE: flip cards =====
// Clicking a card (or its "Flip me" button) turns it over.
// Clicking a link on the back opens the link instead of flipping.

document.querySelectorAll(".flip-card").forEach(function (card) {
    card.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            return; // it's a link like "View on GitHub", let it work normally
        }
        card.classList.toggle("flipped");
    });
});


// ===== CONTACT PAGE: copy email button =====

const copyButton = document.querySelector(".copy-email");

if (copyButton) {
    copyButton.addEventListener("click", function () {
        navigator.clipboard.writeText(copyButton.dataset.email).then(function () {
            copyButton.textContent = "Copied!";
            setTimeout(function () {
                copyButton.textContent = "Copy";
            }, 2000);
        });
    });
}
