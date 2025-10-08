import { loadStripe } from "@stripe/stripe-js";
import { PUBLIC_STRIPE_PUBLISHABLE_KEY } from "$env/static/public";

let stripePromise = null;

export function getStripe() {
  if (!stripePromise) {
    if (!PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      console.error("PUBLIC_STRIPE_PUBLISHABLE_KEY manquante. Vérifie ton .env et redémarre le dev server.");
      return null;
    }
    stripePromise = loadStripe(PUBLIC_STRIPE_PUBLISHABLE_KEY);
  }
  return stripePromise;
};