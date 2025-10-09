// src/lib/stores/wishlist.js
import { writable, derived, get } from "svelte/store";

const isBrowser = typeof window !== "undefined";
const listeners = new Set(); 

function jsonParseSafe(str, fallback = []) {
  try { return JSON.parse(str) ?? fallback; } catch { return fallback; }
}

function createWishlist() {
  const inner = writable(new Set());
  let key = "wishlist:guest";

  function read() {
    if (!isBrowser) return new Set();
    const raw = localStorage.getItem(key);
    const arr = jsonParseSafe(raw, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function write(setVal) {
    if (!isBrowser) return;
    localStorage.setItem(key, JSON.stringify([...setVal]));
  }

  function useStorageEvents() {
    if (!isBrowser || listeners.has(key)) return;
    const handler = (e) => {
      if (e.key === key) {
        inner.set(read());
      }
    };
    window.addEventListener("storage", handler);
    listeners.add(key);
  }

  return {
    // store
    subscribe: inner.subscribe,

    /** Initialise le store sur une "clé utilisateur".
     *  - ex: "guest" (par défaut), ou "user:12" si l'user est connecté.
     *  - initialIds (optionnel) te permet d’injecter une valeur de départ.
     */
    init(userKey = "guest", initialIds = null) {
      key = `wishlist:${userKey || "guest"}`;
      const start = initialIds ? new Set(initialIds) : read();
      inner.set(start);
      write(start);
      useStorageEvents();
    },

    add(id) {
      inner.update((s) => {
        const n = new Set(s);
        n.add(id);
        write(n);
        return n;
      });
    },

    remove(id) {
      inner.update((s) => {
        const n = new Set(s);
        n.delete(id);
        write(n);
        return n;
      });
    },

    toggle(id) {
      inner.update((s) => {
        const n = new Set(s);
        n.has(id) ? n.delete(id) : n.add(id);
        write(n);
        return n;
      });
    },

    has(id) { return get(inner).has(id); },

    clear() {
      const empty = new Set();
      inner.set(empty);
      write(empty);
    }
  };
}

export const wishlist = createWishlist();
// Helpers
export const isInWishlist = (id) => derived(wishlist, (s) => s.has(id));
export const wishlistSize = derived(wishlist, (s) => s.size);
export const wishlistList = derived(wishlist, (s) => [...s]);
