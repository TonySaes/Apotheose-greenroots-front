<script>
  import { onMount } from "svelte";
  import { get } from "svelte/store";
  import { cart } from "$lib/stores/cart";

  import { formatPriceToDisplay } from "$lib/utils/PriceFormatter.js";

  let cartItems = get(cart);
  let paymentMethod = "card";
  let sameAsDelivery = true;
  let billing = {
    firstname: "",
    lastname: "",
    mail: "",
    phone_number: "",
    address_number: "",
    address_streetname: "",
    city: "",
    postal_code: "",
    // country: "France",
  };
  $: total = cartItems.reduce((sum, item) => sum + (item.price) * item.quantity, 0);

  async function fetchCurrentUser() {
    const token = localStorage.getItem("token");
    if (!token) {
      return;
    };
    try {
      const response = await fetch("http://localhost:3000/api/users/me", {
        method: "GET",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
      });
      if (!response.ok) {
        throw new Error("Utilisateur introuvable");
      }
      const data = await response.json();
      const user = data.user;
      billing = {
        firstname: user.firstname || "",
        lastname: user.lastname || "",
        mail: user.mail || "",
        phone_number: user.phone_number || "",
        address_number: user.address_number || "",
        address_streetname: user.address_streetname || "",
        city: user.city || "",
        postal_code: user.postal_code || "",
        // country: user.country || "",
      };
    } catch (error) {
      console.error("Erreur lors de la récupération de l'utilisateur :", error);
    }
  }

  function confirmOrder() {
    const order = {
      items: cartItems,
      total,
      billing,
      paymentMethod,
      timestamp: new Date().toISOString()
    };
    console.log("🎯 Commande confirmée :", order);
    alert("Commande confirmée ! Merci pour votre achat 🌱");
  }
 onMount(() => {
    document.title = "Finaliser ma commande - GreenRoots";
    fetchCurrentUser();
  });
</script>

<div class="checkout-container">
  <h1 class="main-title">🌱 Finaliser ma commande</h1>

  <div class="checkout-grid">
    <!-- Forms -->
    <div class="forms-column">

      <!-- Personal data -->
      <section class="checkout-section">
        <div class="section-header">
          <h2>👤 Informations personnelles</h2>
        </div>
        <div class="form-grid">
          <div class="input-group">
            <label for="firstname">Prénom *</label>
            <input type="text" id="firstname" placeholder={billing.firstname} bind:value={billing.firstname} required />
          </div>
          <div class="input-group">
            <label for="lastname">Nom *</label>
            <input type="text" id="lastname" placeholder={billing.lastname} bind:value={billing.lastname} required />
          </div>
          <div class="input-group full-width">
            <label for="mail">Email *</label>
            <input type="email" id="mail" placeholder={billing.mail} bind:value={billing.mail} required />
          </div>
          <div class="input-group full-width">
            <label for="phone_number">Téléphone</label>
            <input type="tel" id="phone_number" placeholder={billing.phone_number} bind:value={billing.phone_number} />
          </div>
        </div>
      </section>

      <!-- Address section -->
      <section class="checkout-section">
        <div class="section-header">
          <h2>📍 Adresse de facturation</h2>
        </div>
        <div class="form-grid">
          <div class="input-group">
            <label for="address_number">Numéro d'adresse *</label>
            <input type="text" id="address_number" placeholder={billing.address_number} bind:value={billing.address_number} required />
          </div>
          <div class="input-group full-width">
            <label for="address_streetname">Adresse complète *</label>
            <input type="text" id="address_streetname" placeholder={billing.address_streetname} bind:value={billing.address_streetname} required />
          </div>
          <div class="input-group">
            <label for="postal_code">Code postal *</label>
            <input type="text" id="postal_code" placeholder={billing.postal_code} bind:value={billing.postal_code} required />
          </div>
          <div class="input-group">
            <label for="city">Ville *</label>
            <input type="text" id="city" placeholder={billing.city} bind:value={billing.city} required />
          </div>
          <!-- <div class="input-group full-width">
            <label for="country">Pays</label>
            <input type="text" id="country" placeholder={billing.country} bind:value={billing.country} />
          </div> -->
        </div>
      </section>

      <!-- Payment section -->
      <section class="checkout-section">
        <div class="section-header">
          <h2>💳 Méthode de paiement</h2>
        </div>
        <div class="payment-options">
          <label class="payment-option">
            <input type="radio" bind:group={paymentMethod} value="card" />
            <div class="payment-content">
              <span class="payment-icon">💳</span>
              <span>Carte bancaire</span>
            </div>
          </label>
          <label class="payment-option">
            <input type="radio" bind:group={paymentMethod} value="paypal" />
            <div class="payment-content">
              <span class="payment-icon">💰</span>
              <span>PayPal</span>
            </div>
          </label>
          <label class="payment-option">
            <input type="radio" bind:group={paymentMethod} value="transfer" />
            <div class="payment-content">
              <span class="payment-icon">🏦</span>
              <span>Virement bancaire</span>
            </div>
          </label>
        </div>
      </section>
    </div>

    <!-- Summary -->
    <div class="summary-column">
      <section class="order-summary">
        <div class="section-header">
          <h2>📦 Récapitulatif de commande</h2>
        </div>
        
        <div class="cart-items">
          {#each cartItems as item}
            <div class="summary-item">
              <img src={item.image} alt={item.name} />
              <div class="item-details">
                <h4>{item.name}</h4>
                <p>Quantité: {item.quantity}</p>
              </div>
              <div class="item-price">
                {formatPriceToDisplay(item.price * item.quantity)}
              </div>
            </div>
          {/each}
        </div>

        <div class="total-line">
          <span>Total</span>
          <span class="total-amount">{formatPriceToDisplay(total)}</span>
        </div>

        <button class="confirm-btn" on:click={confirmOrder}>
          🌱 Confirmer et planter mes arbres !
        </button>
      </section>
    </div>
  </div>
</div>

<style>
  /* global styles */
  :global(body) {
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    min-height: 100vh;
  }

  /* Main container */
  .checkout-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem;
    padding-top: 12vh; /* Espace pour navbar */
    min-height: 100vh;
    box-sizing: border-box;
  }
  .main-title {
    text-align: center;
    margin-bottom: 2rem;
    font-size: 2.2rem;
    font-weight: 300;
    color: #2c3e50;
    text-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  /* Column layout */
  .checkout-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
  }

  /* Common sections */
  .checkout-section, .order-summary {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
  }
  .section-header {
    margin-bottom: 1.5rem;
    border-bottom: 1px solid #f0f0f0;
    padding-bottom: 0.75rem;
  }
  .section-header h2 {
    margin: 0;
    font-size: 1.3rem;
    color: #2c3e50;
    font-weight: 600;
  }

  /* Form grid */
  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  .input-group {
    display: flex;
    flex-direction: column;
  }
  .input-group.full-width {
    grid-column: 1 / -1;
  }
  .input-group label {
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: #2c3e50;
    font-size: 0.9rem;
  }
  .input-group input {
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 1rem;
    background: #fafafa;
    transition: all 0.3s ease;
    box-sizing: border-box;
  }
  .input-group input:focus {
    outline: none;
    border-color: #27ae60;
    background: white;
    box-shadow: 0 0 0 2px rgba(39, 174, 96, 0.1);
  }

  /* Payment options */
  .payment-options {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .payment-option {
    display: flex;
    align-items: center;
    padding: 1rem;
    border: 2px solid #f0f0f0;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    background: #fafafa;
  }
  .payment-option:hover {
    border-color: #27ae60;
    background: rgba(39, 174, 96, 0.05);
  }
  .payment-option input[type="radio"] {
    margin-right: 1rem;
    accent-color: #27ae60;
  }
  .payment-content {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 500;
  }
  .payment-icon {
    font-size: 1.2rem;
  }

  /* Summary */
  .order-summary {
    position: sticky;
    top: 1rem;
    height: fit-content;
  }
  .cart-items {
    margin-bottom: 1.5rem;
  }
  .summary-item {
    display: grid;
    grid-template-columns: 60px 1fr auto;
    gap: 1rem;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid #f0f0f0;
  }
  .summary-item:last-child {
    border-bottom: none;
  }
  .summary-item img {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }
  .item-details h4 {
    margin: 0 0 0.25rem 0;
    font-size: 0.95rem;
    color: #2c3e50;
    font-weight: 600;
  }
  .item-details p {
    margin: 0;
    font-size: 0.85rem;
    color: #7f8c8d;
  }
  .item-price {
    font-weight: 600;
    color: #27ae60;
  }

  /* Total line */
  .total-line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    border-top: 2px solid #f0f0f0;
    font-size: 1.1rem;
    font-weight: 600;
    color: #2c3e50;
  }
  .total-amount {
    font-size: 1.3rem;
    color: #27ae60;
  }

  /* Confirmation button */
  .confirm-btn {
    width: 100%;
    padding: 1rem;
    background: linear-gradient(135deg, #27ae60, #2ecc71);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    font-size: 1.1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 16px rgba(39, 174, 96, 0.3);
    margin-top: 1rem;
  }
  .confirm-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(39, 174, 96, 0.4);
    background: linear-gradient(135deg, #219a52, #27ae60);
  }

  /* Responsive */
  @media (max-width: 768px) {
    .checkout-grid {
      grid-template-columns: 1fr;
    }
    .form-grid {
      grid-template-columns: 1fr;
    }
    .input-group.full-width {
      grid-column: 1;
    }
    .order-summary {
      position: static;
    }
  }
</style>