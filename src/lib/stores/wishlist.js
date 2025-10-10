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

     addLocal(id) {
      inner.update(s => { const n = new Set(s); n.add(id); write(n); return n; });
    },
    removeLocal(id) {
      inner.update(s => { const n = new Set(s); n.delete(id); write(n); return n; });
    },
    toggleLocal(id) {
      inner.update(s => {
        const n = new Set(s);
        n.has(id) ? n.delete(id) : n.add(id);
        write(n); return n;
      });
    },
    has(id) { return get(inner).has(id); },
    clear() { inner.set(new Set()); write(new Set()); },

    // ====== API ======

    /** Replace local wishlist with API data */
    async hydrateFromApi() {
      const response = await fetch("http://localhost:3000/api/wishlist", {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      });
      if (!response.ok) throw new Error('Failed to fetch wishlist');
      const data = await response.json();
      const s = new Set(Array.isArray(data) ? data : []);
      inner.set(s); write(s);
      return s;
    },

    /** Replace server wishlist with local (logout). */
    async pushAllToApi() {
      const ids = [...get(inner)];
      const response = await fetch("http://localhost:3000/api/wishlist", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ ids })
      });
      if (!response.ok) throw new Error('Failed to update wishlist');
      return ids;
    },

    /** Toggle : update UI or fallback */
    async toggleWithApi(id) {
      const before = new Set(get(inner));
      const wasIn = before.has(id);
      // Optimistic UI
      wasIn ? this.removeLocal(id) : this.addLocal(id);
      try {
        if (wasIn){
          const response = await fetch(`http://localhost:3000/api/wishlist/${id}`, {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json"
            }
          });
          if (!response.ok) throw new Error('Failed to update wishlist');
        } 
        else {
          const response = await fetch(`http://localhost:3000/api/wishlist/${id}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            }
          });
          if (!response.ok) throw new Error('Failed to update wishlist');
        }
      } catch (e) {
        // rollback
        inner.set(before); write(before);
        throw e;
      }
    },

    /** Merge guest wishlist with user wishlist */
    async mergeGuestAndPush(userKey) {
      const guest = readKey("wishlist:guest");
      const currentKey = `wishlist:${userKey}`;
      const userSet = readKey(currentKey);
      const merged = new Set([...userSet, ...guest]);

      key = currentKey;
      inner.set(merged); write(merged);
      // empty guest
      writeKey("wishlist:guest", new Set());

      // sync server
      const response = await fetch("http://localhost:3000/api/wishlist", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ ids: [...merged] })
      });
      if (!response.ok) throw new Error('Failed to update wishlist');
      return merged;
    }
  };
}

export const wishlist = createWishlist();
export const isInWishlist = (id) => derived(wishlist, (s) => s.has(id));
export const wishlistSize = derived(wishlist, (s) => s.size);
export const wishlistList = derived(wishlist, (s) => [...s]);