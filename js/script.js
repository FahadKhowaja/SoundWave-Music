
document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       1. SHOPPING CART COUNTER
    ========================= */

    let cartCount = 0;

    try {
        cartCount = Number(localStorage.getItem("soundwaveCartCount")) || 0;
    } catch (error) {
        cartCount = 0;
    }

    const cartElements = document.querySelectorAll(".cart-count");

    function updateCart() {
        cartElements.forEach(function (element) {
            element.textContent = cartCount;
        });

        try {
            localStorage.setItem("soundwaveCartCount", cartCount);
        } catch (error) {
            // The cart still works for the current page if storage is unavailable.
        }
    }

    updateCart();

    const addButtons = document.querySelectorAll(".add-to-cart");

    addButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            cartCount++;

            updateCart();

            button.textContent = "Added ✓";

        });

    });


    /* =========================
       2. PRODUCT SEARCH
    ========================= */

    const searchInput = document.querySelector("#productSearch");
    const productCards = document.querySelectorAll("[data-product-card]");
    const noResults = document.querySelector("#noResults");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchText = searchInput.value.toLowerCase().trim();

            let visibleProducts = 0;

            productCards.forEach(function (card) {

                const productName = (card.dataset.name || "").toLowerCase();

                if (productName.includes(searchText)) {

                    card.hidden = false;
                    visibleProducts++;

                } else {

                    card.hidden = true;

                }

            });

            if (noResults) {
                noResults.hidden = visibleProducts !== 0;
            }

        });

    }


    /* =========================
       3. CONTACT FORM
    ========================= */

    const contactForm = document.querySelector("#contactForm");
    const formStatus = document.querySelector("#formStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const nameInput = document.querySelector("#name");
            const customerName = nameInput.value.trim();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            formStatus.textContent =
                "Thank you, " + customerName +
                "! Your message has been received for this demo.";

            contactForm.reset();

        });

    }

});
