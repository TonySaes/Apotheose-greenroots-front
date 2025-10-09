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

    if (stripe && clientSecret) {
      const { paymentIntent } = await stripe.retrievePaymentIntent(clientSecret);
      console.log("[confirm] PI status:", paymentIntent?.status);
    }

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

    // (Sécurité) on vide le panier après tentative de finalisation
    cart.set([]);
    localStorage.removeItem("cart");
  };

  onMount(fetchOrder);
</script>

<section class="confirm-card">
  <header class="confirm-head">
    <div class="status"
          class:success={!!order}
          class:processing={!order}
          aria-live="polite">
      <span class="dot" aria-hidden="true"></span>
      <span class="status-text">{title}</span>
    </div>

    {#if error}
      <p class="helper-text">{error}</p>
    {/if}
  </header>

  {#if order}
    <div class="order-section">
      <h1 class="page-title">Merci pour votre commande 🌿</h1>
      <p class="page-sub">Voici le récapitulatif de votre commande.</p>
      <OrderCard {order} />
    </div>
  {:else}
    <div class="loading-box" aria-hidden="true">
      <div class="bar"></div>
    </div>
  {/if}

  <nav class="actions">
    <a href="/auth/mycount" class="btn ghost">Retour à mon compte</a>
    <a href="/" class="btn primary">Continuer mes achats</a>
  </nav>
</section>


<style>
  /* ===== Page layout ===== */
  .confirm-card{
    width: min(100%, 880px);
    background: #fff;
    border: 1px solid rgba(36,110,21,.12);
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,.06);
    padding: clamp(1rem, 2.5vw, 1.5rem);
    margin: 5rem auto;
  }

  /* ===== Header / Status ===== */
  .confirm-head{
    display: grid;
    gap: .5rem;
    margin-bottom: 1rem;
  }
  .status{
    display: inline-flex;
    align-items: center;
    gap: .55rem;
    padding: .55rem .9rem;
    border-radius: 999px;
    font-weight: 600;
    font-size: .95rem;
    border: 1px solid transparent;
    background: #f3f8f5;
    color: #2a5b2b;
  }
  .status.processing{
    background: #fff9e8;
    color: #845700;
    border-color: rgba(245, 181, 56, .35);
  }
  .status.success{
    background: #e9f7ef;
    color: #1f7a4d;
    border-color: rgba(31,122,77,.25);
  }
  .status .dot{
    width: .6rem; height: .6rem; border-radius: 999px;
    background: currentColor;
    box-shadow: 0 0 0 0 currentColor;
    animation: pulse 1.8s ease-out infinite;
  }
  @keyframes pulse{
    0%{ box-shadow: 0 0 0 0 rgba(0,0,0,.0); opacity: .9; }
    70%{ box-shadow: 0 0 0 8px rgba(0,0,0,0); opacity: .6; }
    100%{ box-shadow: 0 0 0 0 rgba(0,0,0,0); opacity: .9; }
  }
  .helper-text{
    margin: 0;
    color: #3b4a3f;
    font-size: .95rem;
  }

  /* ===== Titles ===== */
  .page-title{
    font-size: clamp(1.35rem, 4vw, 1.9rem);
    margin: .5rem 0 0;
    background: linear-gradient(90deg, #246e15, #0b2512);
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent; color: transparent;
  }
  .page-sub{
    margin: .35rem 0 1rem;
    color: #4c5c51;
    font-size: .98rem;
  }

  /* ===== Order block ===== */
  .order-section{
    display: grid;
    gap: .6rem;
  }
  /* OrderCard a déjà ses styles; on ajoute juste une respiration */
  .order-section :global(.order-card){
    margin-top: .35rem;
  }

  /* ===== Loading skeleton ===== */
  .loading-box{
    border: 1px solid rgba(36,110,21,.12);
    background: #fbfdfc;
    border-radius: 12px;
    padding: 1rem;
  }
  .loading-box .bar{
    height: 10px;
    border-radius: 999px;
    width: 40%;
    background: linear-gradient(90deg, rgba(36,110,21,.18), rgba(36,110,21,.08), rgba(36,110,21,.18));
    animation: loading 1s linear infinite;
    background-size: 200% 100%;
  }
  @keyframes loading{
    0%{ background-position: 0% 0; }
    100%{ background-position: 200% 0; }
  }

  /* ===== Actions ===== */
  .actions{
    display: flex;
    flex-wrap: wrap;
    gap: .6rem;
    justify-content: flex-end;
    margin-top: 1rem;
  }
  .btn{
    display: inline-flex; align-items: center; justify-content: center;
    gap: .4rem;
    padding: .65rem 1.1rem;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid transparent;
    text-decoration: none;
    transition: transform .15s ease, box-shadow .15s ease, filter .15s ease, background-color .15s ease;
  }
  .btn:hover{ transform: translateY(-1px); }
  .btn.primary{ background: #246e15; color: #fff; }
  .btn.primary:hover{ box-shadow: 0 6px 14px rgba(36,110,21,.22); }
  .btn.ghost{ background: #fff; color: #246e15; border-color: #246e15; }
  .btn.ghost:hover{ box-shadow: 0 6px 14px rgba(36,110,21,.16); }

  /* ===== Responsive spacing ===== */
  @media (max-width: 720px){
    .confirm-card{
      width: calc(100% - clamp(1.25rem, 6vw, 2rem));
      margin-inline: auto;
    }
    .actions{ justify-content: center; }
  }
  @media (max-width: 960px){
    .confirm-card{
      width: calc(100% - clamp(1.25rem, 6vw, 2rem));
      margin-inline: auto;
      padding-inline: clamp(1rem, 4vw, 1.5rem);
      border-radius: 14px;
    }
  }
</style>
