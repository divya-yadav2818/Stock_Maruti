export const storage = {
    getUsers() {
        return JSON.parse(localStorage.getItem("marutiUsers") || "[]");
    },
    saveUsers(users) {
        localStorage.setItem("marutiUsers", JSON.stringify(users));
    },
    getProducts() {
        return JSON.parse(localStorage.getItem("products") || "[]");
    },
    saveProducts(products) {
        localStorage.setItem("products", JSON.stringify(products));
    },
    getSettings() {
        return JSON.parse(localStorage.getItem("settings") || "{}");
    },
    saveSettings(settings) {
        localStorage.setItem("settings", JSON.stringify(settings));
    },
    setCurrentUser(email) {
        localStorage.setItem("currentUserEmail", email);
    },
    getCurrentUser() {
        return localStorage.getItem("currentUserEmail");
    },
    clearCurrentUser() {
        localStorage.removeItem("currentUserEmail");
    }
};