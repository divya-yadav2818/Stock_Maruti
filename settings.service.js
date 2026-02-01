import { getLoggedUser, updateUser } from './auth.js';

export function setAppLock(email, password){
    const user = getLoggedUser();
    if(user.email !== email) return;
    user.appPassword = password;
    updateUser(user);
}

export function saveDarkMode(email, mode){
    const user = getLoggedUser();
    if(user.email !== email) return;
    user.darkMode = mode;
    updateUser(user);
}

export function getDarkMode(email){
    const user = getLoggedUser();
    if(user.email !== email) return "N";
    return user.darkMode || "N";
}