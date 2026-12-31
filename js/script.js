
/* =========================================
   ARIFA GAME ZONE
   Main JavaScript File
   Designed & Developed by Arifa
========================================= */


/* =========================================
   1. LOCAL STORAGE HELPERS
========================================= */

function getStorageData(key, fallback = []) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch (error) {
        console.error("Storage read error:", error);
        return fallback;
    }
}

function saveStorageData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Storage save error:", error);
        return false;
    }
}


/* =========================================
   2. FAVOURITE GAMES
========================================= */

function getFavourites() {
    return getStorageData("arifaFavourites", []);
}

function isFavourite(gameId) {
    return getFavourites().some(game => game.id === gameId);
}

function addFavourite(game) {
    if (!game || !game.id) {
        return false;
    }

    const favourites = getFavourites();

    if (favourites.some(item => item.id === game.id)) {
        return false;
    }

    favourites.push(game);

    return saveStorageData("arifaFavourites", favourites);
}

function removeFavourite(gameId) {
    const favourites = getFavourites();

    const updatedFavourites = favourites.filter(
        game => game.id !== gameId
    );

    return saveStorageData("arifaFavourites", updatedFavourites);
}

function toggleFavourite(game) {
    if (isFavourite(game.id)) {
        removeFavourite(game.id);
        return false;
    }

    addFavourite(game);
    return true;
}


/* =========================================
   3. UPDATE FAVOURITE BUTTONS
========================================= */

function updateFavouriteButtons() {

    const buttons = document.querySelectorAll("[data-favourite-id]");

    buttons.forEach(button => {

        const gameId = button.dataset.favouriteId;
        const favourite = isFavourite(gameId);

        button.classList.toggle("active", favourite);

        button.setAttribute(
            "aria-pressed",
            favourite ? "true" : "false"
        );

        button.textContent = favourite ? "♥" : "♡";
    });
}


/* =========================================
   4. FAVOURITE BUTTON CLICK
========================================= */

document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-favourite-id]");

    if (!button) return;

    const gameId = button.dataset.favouriteId;

    const game = {
        id: gameId,
        name: button.dataset.gameName || "Game",
        category: button.dataset.gameCategory || "Arcade",
        description: button.dataset.gameDescription || "",
        image: button.dataset.gameImage || "",
        link: button.dataset.gameLink || "#"
    };

    const added = toggleFavourite(game);

    button.classList.toggle("active", added);

    button.textContent = added ? "♥" : "♡";

    button.setAttribute(
        "aria-pressed",
        added ? "true" : "false"
    );

    document.dispatchEvent(
        new CustomEvent("favouritesUpdated")
    );

});


/* =========================================
   5. GAME CATEGORY FILTER
========================================= */

function initializeGameFilters() {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const gameCards = document.querySelectorAll(".game-card");

    if (!filterButtons.length || !gameCards.length) {
        return;
    }

    filterButtons.forEach(button => {

        button.addEventListener("click", function() {

            const selectedCategory = this.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            gameCards.forEach(card => {

                const cardCategory = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory;

                card.style.display = shouldShow ? "" : "none";

            });

        });

    });

}


/* =========================================
   6. GAME SEARCH
========================================= */

function initializeGameSearch() {

    const searchInput = document.querySelector("#gameSearch");

    if (!searchInput) return;

    searchInput.addEventListener("input", function() {

        const searchText = this.value.toLowerCase().trim();

        const gameCards = document.querySelectorAll(".game-card");

        gameCards.forEach(card => {

            const gameName =
                card.querySelector("h3")?.textContent.toLowerCase() || "";

            const gameDescription =
                card.querySelector("p")?.textContent.toLowerCase() || "";

            const matches =
                gameName.includes(searchText) ||
                gameDescription.includes(searchText);

            card.style.display = matches ? "" : "none";

        });

    });

}


/* =========================================
   7. MOBILE NAVIGATION
========================================= */

function initializeMobileNavigation() {

    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (!menuButton || !navLinks) return;

    menuButton.addEventListener("click", function() {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuButton.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function() {
            navLinks.classList.remove("show");
            menuButton.setAttribute("aria-expanded", "false");
        });

    });

}


/* =========================================
   8. AUTOMATIC CURRENT YEAR
========================================= */

function updateCurrentYear() {

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });

}


/* =========================================
   9. SMOOTH SCROLL
========================================= */

function initializeSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}


/* =========================================
   10. INITIALIZE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", function() {

    initializeGameFilters();

    initializeGameSearch();

    initializeMobileNavigation();

    updateFavouriteButtons();

    updateCurrentYear();

    initializeSmoothScroll();

});


/* =========================================
   11. UPDATE WHEN FAVOURITES CHANGE
========================================= */

document.addEventListener("favouritesUpdated", function() {

    updateFavouriteButtons();

});
