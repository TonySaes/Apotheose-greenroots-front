import { writable, derived, get as getStore } from "svelte/store";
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

  // time to live for token (e.g., 1 hour) with auto logout
  let logoutTimer;
  function scheduleAutoLogout(payload) {
    clearTimeout(logoutTimer);
    const expiresIn = payload?.exp ? payload.exp * 1000 : null;
    if (!expiresIn) return;
    const delay = expiresIn - Date.now();
    if (delay > 0) {
      logoutTimer = setTimeout(() => {
        logout();
      }, delay);
    }
  }

  // persist token and email to localStorage + refresh payload
  subscribe((state) => {
    if (state.token) setLocalStorage("token", state.token);
    else removeLocalStorage("token");

    if (state.email) setLocalStorage("email", JSON.stringify(state.email));
    else removeLocalStorage("email");

    state.payload = validateToken(state.token);
    scheduleAutoLogout(state.payload);
  });

  // Store methods
  function setToken(token) {
    const payload = validateToken(token);
    update((state) => ({ ...state, token, payload }));
  };

  function setEmail(email) {
    update((state) => ({ ...state, email }));
  };

  function clear() {
    clearTimeout(logoutTimer);
    set({ token: null, email: null, payload: null });
  };

  function get() {
    return getStore({ subscribe });
  }

  return {
    subscribe,
    setToken,
    setEmail,
    clear,
    get,
  };
};

export const auth = createAuthStore();

export function login({ token, email } = {}) {
  if (token) auth.setToken(token);
  if (email) auth.setEmail(email);
}

export function logout() {
  auth.clear();
}

// Derived store to check if user is authenticated

export const isAuthenticated = derived(auth, ($auth) => {
  const isValidToken = Boolean($auth.token);
  const isNotExpired = $auth.payload ? ($auth.payload.exp * 1000 > Date.now()) : false;
  return isValidToken && isNotExpired;
});

export const isAdmin = derived(auth, ($auth) => {
  const roleFromUser = $auth.user?.role?.name;
  if (roleFromUser) {
    return roleFromUser === "admin";
  }
  const roleFromToken = $auth.payload?.role;
  return roleFromToken === "admin";
});