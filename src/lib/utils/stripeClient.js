import { loadStripe } from "@stripe/stripe-js";

let stripePromise = null;

export function getStripe() {
    if (!stripePromise) {
        const pk = import.meta.env.PUBLIC_STRIPE_PUBLISHABLE_KEY;
        if (!pk) {
            throw new Error("Stripe publishable key is not defined in environment variables.");
        }
        stripePromise = loadStripe(pk);
    }
    return stripePromise;
}