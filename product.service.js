import { storage } from './storage.js';

// ===== Get all products for a user =====
export function getAllProducts(userEmail) {
    const allProducts = storage.getProducts() || [];
    return allProducts.filter(p => p.email === userEmail);
}

// ===== Save updated products for a user =====
export function saveProductsForUser(userEmail, products) {
    const otherProducts = storage.getProducts().filter(p => p.email !== userEmail);
    storage.saveProducts([...otherProducts, ...products]);
}

// ===== Add or update product =====
export function addOrUpdateProduct({ id, name, unit, qty, minQty, type }, userEmail) {
    let products = getAllProducts(userEmail);

    // Check if exact product exists (same name + unit)
    let existing = products.find(
        p => p.id === id || 
        (p.name.toLowerCase() === name.toLowerCase() && p.unit === unit)
    );

    if (type === "Inward") {
        if (existing) {
            existing.qty += parseInt(qty);
            existing.minQty = parseInt(minQty);
            existing.lastUpdated = new Date().toISOString();
        } else {
            const newId = Date.now(); // unique ID
            products.push({
                id: newId,
                name,
                unit,
                qty: parseInt(qty),
                minQty: parseInt(minQty),
                type,
                lastUpdated: new Date().toISOString(),
                email: userEmail
            });
        }
    } else { // Outward
        if (existing) {
            if (existing.qty < parseInt(qty)) {
                alert(`Stock not available. Current quantity: ${existing.qty}`);
                return false;
            }
            existing.qty -= parseInt(qty);
            existing.lastUpdated = new Date().toISOString();
        } else {
            alert("Product not found. Cannot outward.");
            return false;
        }
    }

    saveProductsForUser(userEmail, products);
    return true;
}

// ===== Delete product =====
export function deleteProductById(userEmail, productId) {
    let products = getAllProducts(userEmail).filter(p => p.id !== productId);
    saveProductsForUser(userEmail, products);
}

// ===== Get product by ID =====
export function getProductById(userEmail, productId) {
    return getAllProducts(userEmail).find(p => p.id === productId);
}

// ===== Search products by name =====
export function searchProducts(userEmail, searchText) {
    const products = getAllProducts(userEmail);

    // 🔹 Empty search → return ALL products
    if (!searchText || searchText.trim() === "") {
        return products;
    }

    // 🔹 Less than 2 letters → no filtering
    if (searchText.length < 2) {
        return products;
    }

    // 🔹 Filter by name (case-insensitive)
    return products.filter(p =>
        p.name.toLowerCase().includes(searchText.toLowerCase())
    );
}