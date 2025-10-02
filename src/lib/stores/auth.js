import { writable, derived } from "svelte/store";
import { jwtDecode } from "jwt-decode";
import { get } from "http";


// localStorage access safe for SSR
const hasLocalStorage = typeof localStorage !== "undefined";
function getLocalStorage (key) {
  return hasLocalStorage ? localStorage.getItem(key) : null;
};
function setLocalStorage (key, value) {
  if (hasLocalStorage) {
    localStorage.setItem(key, value);
  }
};
function removeLocalStorage (key) {
  if (hasLocalStorage) {
    localStorage.removeItem(key);
  }
}

// --- Initial state from localStorage ---
const initialToken = getLocalStorage("token");
const initialEmail = getLocalStorage("email");

// jwtDecode will throw if token is invalid/expired
function validateToken(token) {
  if (!token) return null;
  try { return jwtDecode(token); } catch (error) {
    console.error("Invalid token:", error);
    return null;
  }
}

// --- Auth store ---
function createAuthStore() {
  const { subscribe, set, update } = writable({
    token: initialToken || null,
    email: initialEmail ? JSON.parse(initialEmail) : null,
    payload : validateToken(initialToken),
  });


export const auth = writable({
  token: initialToken,
  email: initialEmail ? JSON.parse(initialEmail) : null,
});

// --- Helpers to manage store ---
export function setToken(token) {
  auth.update((state) => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
    return { ...state, token };
  });
}

export function setEmail(email) {
  auth.update((state) => {
    if (email) {
      localStorage.setItem("email", JSON.stringify(email));
    } else {
      localStorage.removeItem("email");
    }
    return { ...state, email };
  });
}

export function logout() {
  setToken(null);
  setEmail(null);
}

// --- Derived store: isAuthed ---
export const isAuthed = derived(auth, ($auth) => {
  if (!$auth.token) return false;

  const { exp } = jwtDecode($auth.token);
  if (exp * 1000 < Date.now()) {
    logout();
    return;
  }

  return true;
});

// --- Derived store: isAdmin ---
export const isAdmin = derived(auth, ($auth) => {
  return $auth.email?.role.name === "admin";
});
