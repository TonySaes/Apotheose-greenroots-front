import { writable, derived, get as getStore } from "svelte/store";
import { jwtDecode } from "jwt-decode";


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
};

// --- Initial state from localStorage ---
const initialToken = getLocalStorage("token");
const initialMail = getLocalStorage("mail");
const initialId = getLocalStorage("id");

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
  const initialPayload = validateToken(initialToken);
  const { subscribe, set, update } = writable({
    token: initialToken || null,
    mail: initialMail ? JSON.parse(initialMail) : null,
    id: initialId ? JSON.parse(initialId) : null,
    payload: initialPayload,
  });

  // time to live for token (1 hour) with auto logout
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
  };


  // persist token and email to localStorage + refresh payload
  subscribe((state) => {
    if (state.token) setLocalStorage("token", state.token);
    else removeLocalStorage("token");

    if (state.mail) setLocalStorage("mail", JSON.stringify(state.mail));
    else removeLocalStorage("mail");

    if (state.id) setLocalStorage("id", JSON.stringify(state.id));
    else removeLocalStorage("id");

    scheduleAutoLogout(state.payload);
  });

  // Store methods
  function setToken(token) {
    const payload = validateToken(token);
    update((s) => ({
      ...s,
      token,
      payload,
      id:   s.id   ?? payload?.id   ?? null,
      mail: s.mail ?? payload?.mail ?? null
    }));
  };

  function setMail(mail) {
    update((state) => ({ ...state, mail }));
  };

  function setId(id) {
    update((state) => ({ ...state, id }));
  }

  function clear() {
    clearTimeout(logoutTimer);
    set({ token: null, mail: null, id: null, payload: null });
  };

  function get() {
    return getStore({ subscribe });
  }

  return {
    subscribe,
    setToken,
    setMail,
    setId,
    clear,
    get,
  };
};

export const auth = createAuthStore();

export function login({ token, mail, id } = {}) {
  if (token) auth.setToken(token);
  if (mail) auth.setMail(mail);
  if (id) auth.setId(id);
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

export const user = derived(auth, ($a) => ({
  id:   $a.id   ?? $a.payload?.id   ?? null,
  mail: $a.mail ?? $a.payload?.mail ?? null,
  role: $a.payload?.role ?? null
}));