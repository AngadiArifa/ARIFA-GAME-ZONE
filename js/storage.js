
/* =========================================
   ARIFA GAME ZONE
   STORAGE MANAGEMENT
   Designed & Developed by Arifa
========================================= */

const AGZStorage = {

    /* =====================================
       1. STORAGE KEYS
    ===================================== */

    KEYS: {
        PROFILE: "arifaPlayerProfile",
        SCORES: "arifaGameScores",
        FAVOURITES: "arifaFavourites"
    },


    /* =====================================
       2. GET DATA
    ===================================== */

    get(key, fallback = null) {

        try {
            const data = localStorage.getItem(key);

            if (data === null) {
                return fallback;
            }

            return JSON.parse(data);

        } catch (error) {
            console.error("Unable to read storage:", error);
            return fallback;
        }

    },


    /* =====================================
       3. SAVE DATA
    ===================================== */

    set(key, value) {

        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;

        } catch (error) {
            console.error("Unable to save storage:", error);
            return false;
        }

    },


    /* =====================================
       4. REMOVE DATA
    ===================================== */

    remove(key) {

        try {
            localStorage.removeItem(key);
            return true;

        } catch (error) {
            console.error("Unable to remove storage:", error);
            return false;
        }

    },


    /* =====================================
       5. PLAYER PROFILE
    ===================================== */

    getProfile() {

        return this.get(this.KEYS.PROFILE, {
            name: "Guest Player",
            username: "guest",
            bio: "Welcome to ARIFA GAME ZONE!"
        });

    },


    saveProfile(profile) {

        if (!profile || typeof profile !== "object") {
            return false;
        }

        const currentProfile = this.getProfile();

        const updatedProfile = {
            ...currentProfile,
            ...profile
        };

        return this.set(
            this.KEYS.PROFILE,
            updatedProfile
        );

    },


    /* =====================================
       6. GAME SCORES
    ===================================== */

    getScores() {

        const scores = this.get(this.KEYS.SCORES, []);

        return Array.isArray(scores) ? scores : [];

    },


    saveScore(gameName, score) {

        const numericScore = Number(score);

        if (
            typeof gameName !== "string" ||
            !Number.isFinite(numericScore) ||
            numericScore < 0
        ) {
            return false;
        }

        const profile = this.getProfile();

        const scores = this.getScores();

        const newRecord = {
            player: profile.name || "Guest Player",
            game: gameName,
            score: numericScore,
            date: new Date().toISOString()
        };

        scores.push(newRecord);

        return this.set(
            this.KEYS.SCORES,
            scores
        );

    },


    /* =====================================
       7. BEST SCORE
    ===================================== */

    getBestScore(gameKey) {

        const key = "arifaBest" + gameKey;

        const score = Number(
            localStorage.getItem(key) || 0
        );

        return Number.isFinite(score) ? score : 0;

    },


    saveBestScore(gameKey, score) {

        const numericScore = Number(score);

        if (
            !Number.isFinite(numericScore) ||
            numericScore < 0
        ) {
            return false;
        }

        const currentBest = this.getBestScore(gameKey);

        if (numericScore > currentBest) {

            try {
                localStorage.setItem(
                    "arifaBest" + gameKey,
                    String(numericScore)
                );

                return true;

            } catch (error) {
                console.error("Unable to save best score:", error);
                return false;
            }

        }

        return false;

    },


    /* =====================================
       8. FAVOURITE GAMES
    ===================================== */

    getFavourites() {

        const favourites = this.get(
            this.KEYS.FAVOURITES,
            []
        );

        return Array.isArray(favourites) ? favourites : [];

    },


    addFavourite(game) {

        if (!game || !game.id) {
            return false;
        }

        const favourites = this.getFavourites();

        const alreadyExists = favourites.some(
            item => item.id === game.id
        );

        if (alreadyExists) {
            return false;
        }

        favourites.push(game);

        return this.set(
            this.KEYS.FAVOURITES,
            favourites
        );

    },


    removeFavourite(gameId) {

        const favourites = this.getFavourites();

        const updatedFavourites = favourites.filter(
            game => game.id !== gameId
        );

        return this.set(
            this.KEYS.FAVOURITES,
            updatedFavourites
        );

    },


    isFavourite(gameId) {

        return this.getFavourites().some(
            game => game.id === gameId
        );

    },


    /* =====================================
       9. PLAYER STATISTICS
    ===================================== */

    getStatistics() {

        const scores = this.getScores();
        const favourites = this.getFavourites();

        const highestScore = scores.length
            ? Math.max(...scores.map(item => Number(item.score) || 0))
            : 0;

        const totalPoints = scores.reduce(
            (total, item) => total + (Number(item.score) || 0),
            0
        );

        return {
            totalGames: scores.length,
            highestScore: highestScore,
            totalPoints: totalPoints,
            favouriteCount: favourites.length
        };

    },


    /* =====================================
       10. RECENT GAME ACTIVITY
    ===================================== */

    getRecentActivity(limit = 5) {

        const scores = this.getScores();

        return scores
            .slice()
            .reverse()
            .slice(0, limit);

    },


    /* =====================================
       11. CLEAR ALL GAME DATA
    ===================================== */

    clearGameData() {

        const keys = [
            this.KEYS.SCORES,
            this.KEYS.FAVOURITES,

            "arifaBestSnakeScore",
            "arifaBestPingPongScore",
            "arifaBestBrickBreakerScore",
            "arifaBestMemoryScore",
            "arifaBestTicTacToeScore",
            "arifaBestPuzzleScore",
            "arifaBestRPSScore",
            "arifaBestFlappyScore",
            "arifaBest2048Score"
        ];

        keys.forEach(key => {
            this.remove(key);
        });

        return true;

    }

};


/* =========================================
   STORAGE READY
========================================= */

console.log("ARIFA GAME ZONE Storage Ready!");
