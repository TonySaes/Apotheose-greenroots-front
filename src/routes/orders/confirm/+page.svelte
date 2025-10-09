<script>
  import "/src/app.css";
  import { onMount } from "svelte";
  import { getStripe } from "$lib/utils/stripeClient.js";
  import { cart } from "$lib/stores/cart.js";
  import OrderCard from "$lib/assets/components/OrderCard.svelte";

  let title = "Vérification du paiement…";
  let order = null; 
  let error = "";

  async function fetchOrder() {
    const stripe = await getStripe();
    const params = new URLSearchParams(location.search);
    const pi = params.get("payment_intent");
    const clientSecret = params.get("payment_intent_client_secret");

    // statut Stripe
    if (stripe && clientSecret) {
      const { paymentIntent } = await stripe.retrievePaymentIntent(clientSecret);
      console.log("[confirm] PI status:", paymentIntent?.status);
    }

    // back
    const token = localStorage.getItem("token") || "";
    let delay = 300;
    for (let i = 0; i < 6; i++) {
      const res = await fetch(`http://localhost:3000/api/orders/by-payment-intent/${pi}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        order = data.order ?? data;
        title = "Paiement confirmé ✅";
        cart.set([]);
        localStorage.removeItem("cart");
        return;
      }
      await new Promise(r => setTimeout(r, delay));
      delay = Math.min(delay * 2, 1500);
      title = "Traitement en cours…";
      error = "Commande en cours de finalisation… Veuillez patienter.";
    }

    // empty cart after successful order
    cart.set([]);
    localStorage.removeItem("cart");
  };

  onMount(async () => {
    fetchOrder();
  });
</script>

<h1>{title}</h1>
{#if error}<p>{error}</p>{/if}
{#if order}
  <OrderCard {order} />
{/if}
<p><a href="/auth/mycount">Retour à mon compte</a></p>
