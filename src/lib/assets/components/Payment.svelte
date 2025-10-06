<script>
  import { getStripe } from "$lib/utils/stripeClient.js";
  import { onMount } from "svelte";

  let stripe = null;
  let elements = null;
  let clientSecret = "";
  let isReady = false;
  let isProcessing = false;
  let message = "";
  

    // Handle Stripe payment
  async function handlePayment() {
    const cartItems = get(cart) || [];
    const items = cartItems.map((it) => ({
      tree_id: Number(it.id),
      quantity: Number(it.quantity)
    }));

    stripe = await getStripe();
    if (!stripe) {
      message = "Erreur de connexion au service de paiement.";
      return;
    };

    const token = localStorage.getItem("token");
    if (!token) {
      message = "Vous devez être connecté pour passer une commande.";
      return;
    };
    console.log("[PaymentForm] payload envoyé au back:", { items });
    // Create PaymentIntent on the server
    try {
      const response = await fetch("http://localhost:3000/api/payments/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ items }),
      });
      if (!response.ok) {
        throw new Error("Erreur lors de la création du paiement.");
      };
      const data = await response.json();
      clientSecret = data.clientSecret;

      elements = stripe.elements({ clientSecret });
      const paymentElement = elements.create("payment");
      paymentElement.mount("#payment-element");
      isReady = true;
    } catch (error) {
      console.error("Erreur lors de la création du PaymentIntent :", error);
      message = "Erreur lors de la création du paiement.";
    }
  };

  // Submit payment
  async function submitPayment() {
    if (!stripe || !elements || !clientSecret) {
      message = "Le service de paiement n'est pas prêt.";
      return;
    }
    isProcessing = true;
    message = "";
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + "/orders/confirmation",
        receipt_email: billing.mail,
      },
    });
    if (error) {
      message = error.message || "Erreur lors du traitement du paiement.";
      isProcessing = false;
    } else {
      message = "Paiement en cours de traitement...";
    }
  };

    onMount(() => {
        handlePayment();
    });
</script>

<form 
  onsubmit={(event) => { 
    event.preventDefault(); 
    submitPayment(); 
  }} 
  aria-label="Paiement" 
  style="margin-block:1rem"
>
  <div id="payment-element" aria-busy={!isReady}></div>
  <button
    type="submit"
    class="btn-pay"
    disabled={!isReady || isProcessing}
    onclick={submitPayment}
  >
    {isProcessing ? "Traitement…" : "Payer maintenant"}
  </button>
  {#if message}
    <p class="msg" role="alert" aria-live="polite">{message}</p>
  {/if}
</form>

<style>
  #payment-element { margin: 1rem 0; }
  .btn-pay {
    inline-size: 100%;
    padding: .875rem 1rem;
    font-weight: 600;
    border: none;
    border-radius: .5rem;
    cursor: pointer;
  }
  .btn-pay:disabled { opacity: .6; cursor: not-allowed; }
  .msg { margin-top: .5rem; }
</style>