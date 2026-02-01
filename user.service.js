import { storage } from './storage.js';

export function getUsers() {
    return storage.getUsers();
}

export function getUserByEmail(email) {
    const users = getUsers();
    return users.find(u => u.email === email);
}

export function updateUser(user) {
    const users = getUsers().map(u => u.email === user.email ? user : u);
    storage.saveUsers(users);
}
