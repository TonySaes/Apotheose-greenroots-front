// src/lib/stores/wishlist.js
import { writable, derived, get } from "svelte/store";

const isBrowser = typeof window !== "undefined";

function jsonParseSafe(str, fallback = []) {
  try { return JSON.parse(str) ?? fallback; } catch { return fallback; }
}
function readKey(key) {
  if (!isBrowser) return new Set();
  const raw = localStorage.getItem(key);
  const arr = jsonParseSafe(raw, []);
  return new Set(Array.isArray(arr) ? arr : []);
}
function writeKey(key, setVal) {
  if (!isBrowser) return;
  localStorage.setItem(key, JSON.stringify([...setVal]));
}

function createWishlist() {
  const inner = writable(new Set()); // IDs
  let key = "wishlist:guest";

  function read()    { return readKey(key); }
  function write(s)  { writeKey(key, s); }

  return {
    subscribe: inner.subscribe,

    init(userKey = "guest", initialIds = null) {
      key = `wishlist:${userKey || "guest"}`;
      const start = initialIds ? new Set(initialIds) : read();
      inner.set(start);
      write(start);
    },

    async mergeGuestIntoCurrent({ fetch: _fetch, token } = {}) {
      if (!isBrowser) return;
      const guestKey = "wishlist:guest";
      if (key === guestKey) return;

      const guestSet = readKey(guestKey);
      if (guestSet.size === 0) return;

      const current = get(inner);
      const merged = new Set([...current, ...guestSet]);

      // 1. MAJ store + localStorage (user:<id>)
      inner.set(merged);
      write(merged);
      // 2. Clear guest
      writeKey(guestKey, new Set());

      // 3. (Optionnel) Sync API côté serveur pour persister la fusion
      //    -> à activer quand ton endpoint sera prêt.
      if (_fetch && token) {
        try {
          await _fetch("/api/wishlist", {
            method: "PUT", 
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ treeIds: [...merged] })
          });
        } catch (e) {
          console.warn("Wishlist merge sync failed:", e);
        }
      }
    },

    add(id) {
      inner.update((s) => { const n = new Set(s); n.add(id); write(n); return n; });
    },
    remove(id) {
      inner.update((s) => { const n = new Set(s); n.delete(id); write(n); return n; });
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
export const isInWishlist = (id) => derived(wishlist, (s) => s.has(id));
export const wishlistSize = derived(wishlist, (s) => s.size);
export const wishlistList = derived(wishlist, (s) => [...s]);
