export function signup(user){
    const users = JSON.parse(localStorage.getItem("marutiUsers") || "[]");

    // Only add new user if email doesn't exist
    const exists = users.some(u => u.email === user.email);
    if(!exists){
        users.push(user);
        localStorage.setItem("marutiUsers", JSON.stringify(users));
    }
}

export function getLoggedUser(){
    const email = localStorage.getItem("currentUserEmail");
    if(!email) return null;
    const users = JSON.parse(localStorage.getItem("marutiUsers") || "[]");
    return users.find(u => u.email === email) || null;
}

export function logout(){
    localStorage.removeItem("currentUserEmail");
    localStorage.setItem("isLoggedOut", "true"); // mark user as logged out
    window.location.href = "index.html";
}

export function updateUser(updatedUser){
    const users = JSON.parse(localStorage.getItem("marutiUsers") || "[]");
    const index = users.findIndex(u => u.email === updatedUser.email);
    if(index !== -1){
        users[index] = updatedUser;
        localStorage.setItem("marutiUsers", JSON.stringify(users));
    }
}