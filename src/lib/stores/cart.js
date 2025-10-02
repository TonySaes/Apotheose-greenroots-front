
import { writable } from "svelte/store";

const storedCart = 
    typeof localStorage !== "undefined" && localStorage.getItem("cart");




export const cart = writable(storedCart ? JSON.parse(storedCart) : []);
cart.subscribe((value) => {
    if (typeof localStorage !== "undefined") {
        localStorage.setItem("cart", JSON.stringify(value));
    }
})

export function addToCart(tree) {
    cart.update((items) => {
        const existing = items.find((item) => item.id === tree.id);
        if (existing) {
            return items.map(item =>
                item.id === tree.id? { ...item, quantity: item.quantity +1 }
                : item
            );
        }
        return [...items, { ...tree, quantity:1 }];
    });
}

export function removeFromCart(id) {
    cart.update(items => items.filter(item => item.id !== id));
}

export function updateQuantity(id, quantity) {
    cart.update(items =>
        items.map(item => 
            item.id === id ? { ...item, quantity: Math.max(1, quantity )} : item
        )
    );
}

export function clearCart() {
  cart.set([]);
}
