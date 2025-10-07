<script>
  import { onMount } from "svelte";
  import { getStripe } from "$lib/utils/stripeClient.js";
  import { cart } from "$lib/stores/cart.js";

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
    const res = await fetch(`http://localhost:3000/api/orders/by-payment-intent/${pi}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) {
      error = "Commande en cours de finalisation… Rafraîchis dans quelques secondes.";
      title = "Traitement en cours…";
      return;
    }
    const data = await res.json();
    order = data.order;
    title = "Paiement confirmé ✅";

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
  <p>Commande <strong>{order.order_number}</strong></p>
  <ul>
    {#each order.order_lines as line}
      <li>{line.tree.name} × {line.quantity}</li>
    {/each}
  </ul>
{/if}
<p><a href="/auth/mycount">Retour à mon compte</a></p>
