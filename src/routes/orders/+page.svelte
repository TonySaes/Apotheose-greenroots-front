<script>
  import { cart } from "$lib/stores/cart";
	import { onMount } from "svelte";
  import { get } from "svelte/store";

  // 🛒 TEST - Utilise les même données que le panier pour cohérence
  let cartItems = [
    {
      id: 1,
      name: "Chêne Royal Premium",
      price: 3250, // 32.50€
      quantity: 5,
      image: "/img-trees/acacia.jpg"
    },
    {
      id: 2,
      name: "Érable du Canada", 
      price: 2400, // 24.00€
      quantity: 1,
      image: "/img-trees/erable.jpg"
    },
    {
      id: 3,
      name: "Hêtre Centenaire Bio",
      price: 2800, // 28.00€
      quantity: 1,
      image: "/img-trees/hetre_commun.jpg"
    }
  ];

  $: total = cartItems.reduce((sum, item) => sum + (item.price / 100) * item.quantity, 0);

  let billing = {
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    address: "",
    city: "", 
    zip: "",
    country: "France",
  };

  let paymentMethod = "card";
  let sameAsDelivery = true;
  let showConfirmation = false;

  function confirmOrder() {
    const order = {
      items: cartItems,
      total,
      billing,
      paymentMethod,
      timestamp: new Date().toISOString()
    };
    console.log("🎯 Commande confirmée :", order);
    showConfirmation = true;
    
    // Auto-fermer après 5 secondes
    setTimeout(() => {
      showConfirmation = false;
    }, 5000);
  }
 onMount(() => {
    document.title = "Finaliser ma commande - GreenRoots";
  });
</script>

<div class="checkout-container">
  <h1>🌱 Finaliser ma commande</h1>

  <div class="checkout-grid">
    <!-- Colonne gauche : Formulaire -->
    <div class="forms-column">
      
      <!-- Section informations personnelles -->
      <section class="checkout-section">
        <div class="section-header">
          <h2> Informations personnelles</h2>
        </div>
        <div class="form-grid">
          <div class="input-group">
            <label for="firstname">Prénom *</label>
            <input type="text" id="firstname" placeholder="Votre prénom" bind:value={billing.firstname} required />
          </div>
          <div class="input-group">
            <label for="lastname">Nom *</label>
            <input type="text" id="lastname" placeholder="Votre nom" bind:value={billing.lastname} required />
          </div>
          <div class="input-group full-width">
            <label for="mail">Email *</label>
            <input type="email" id="mail" placeholder="votre.email@exemple.com" bind:value={billing.email} required />
          </div>
          <div class="input-group full-width">
            <label for="phone_number">Téléphone</label>
            <input type="tel" id="phone_number" placeholder="06 12 34 56 78" bind:value={billing.phone} />
          </div>
        </div>
      </section>

      <!-- Section adresse -->
      <section class="checkout-section">
        <div class="section-header">
          <h2>📍 Adresse de livraison</h2>
        </div>
        <div class="form-grid">
          <div class="input-group">
            <label for="address_number">Numéro d'adresse *</label>
            <input type="text" id="address_number" placeholder="123" bind:value={billing.address_number} required />
          </div>
          <div class="input-group full-width">
            <label for="address_streetname">Adresse complète *</label>
            <input type="text" id="address_streetname" placeholder="123 Rue de la Forêt" bind:value={billing.address} required />
          </div>
          <div class="input-group">
            <label for="postal_code">Code postal *</label>
            <input type="text" id="postal_code" placeholder="75001" bind:value={billing.zip} required />
          </div>
          <div class="input-group">
            <label for="city">Ville *</label>
            <input type="text" id="city" placeholder="Paris" bind:value={billing.city} required />
          </div>
          <div class="input-group full-width">
            <label for="country">Pays</label>
            <select id="country" bind:value={billing.country}>
              <option value="France">France</option>
              <option value="Belgique">Belgique</option>
              <option value="Suisse">Suisse</option>
              <option value="Canada">Canada</option>
            </select>
          </div>
        </div>
      </section>

      <!-- Section paiement -->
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
            <input type="radio" bind:group={paymentMethod} value="stripe" />
            <div class="payment-content">
              <!--span class="payment-icon" image="static/logos--stripe.png">💰</span-->
              <span>Stripe</span>
            </div>
          </label>
          <label class="payment-option">
            <input type="radio" bind:group={paymentMethod} value="transfer" />
            <div class="payment-content">
              <!--span class="payment-icon">🏦</span-->
              <span>Virement bancaire</span>
            </div>
          </label>
        </div>
      </section>
    </div>

    <!-- Colonne droite : Récapitulatif -->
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
                {((item.price / 100) * item.quantity).toFixed(2)} €
              </div>
            </div>
          {/each}
        </div>

        <div class="total-line">
          <span>Total</span>
          <span class="total-amount">{total.toFixed(2)} €</span>
        </div>

        <button class="confirm-btn" on:click={confirmOrder}>
          🌱 Confirmer et planter mes arbres !
        </button>
      </section>
    </div>
  </div>
</div>

<!-- Modal de confirmation -->
{#if showConfirmation}
  <div class="confirmation-overlay">
    <div class="confirmation-modal">
      <div class="confirmation-content">
        <div class="success-icon">✅</div>
        <h2>Commande confirmée !</h2>
        <p>Merci pour votre achat 🌱</p>
        <p class="success-message">Vos arbres seront plantés très bientôt !</p>
        <button class="close-btn" on:click={() => showConfirmation = false}>
          Fermer
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  /* Background cohérent avec le panier */
  :global(body) {
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    min-height: 100vh;
  }

  /* Container principal */
  .checkout-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem;
    padding-top: 12vh; /* Espace pour navbar */
    min-height: 100vh;
    box-sizing: border-box;
  }

  h1 {
    text-align: center;
    margin-bottom: 2rem;
    font-size: 2.2rem;
    font-weight: 300;
    color: #2c3e50;
    text-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  /* Layout en colonnes */
  .checkout-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
  }

  /* Sections communes */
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

  /* Grille formulaire */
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

  .input-group input,
  .input-group select {
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 1rem;
    background: #fafafa;
    transition: all 0.3s ease;
    box-sizing: border-box;
  }

  .input-group input:focus,
  .input-group select:focus {
    outline: none;
    border-color: #27ae60;
    background: white;
    box-shadow: 0 0 0 2px rgba(39, 174, 96, 0.1);
  }

  /* Options de paiement */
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

  /* Récapitulatif commande */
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

  /* Ligne total */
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

  /* Bouton confirmation */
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

  /* Modal de confirmation */
  .confirmation-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    animation: fadeIn 0.3s ease-out;
  }

  .confirmation-modal {
    background: white;
    border-radius: 16px;
    padding: 0;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    max-width: 400px;
    width: 90%;
    animation: slideIn 0.3s ease-out;
  }

  .confirmation-content {
    text-align: center;
    padding: 2rem;
  }

  .success-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
    animation: bounce 0.6s ease-out;
  }

  .confirmation-content h2 {
    margin: 0 0 0.5rem 0;
    font-size: 1.8rem;
    color: #27ae60;
    font-weight: 600;
  }

  .confirmation-content p {
    margin: 0.5rem 0;
    color: #2c3e50;
    font-size: 1.1rem;
  }

  .success-message {
    color: #7f8c8d !important;
    font-size: 0.95rem !important;
    margin-bottom: 1.5rem !important;
  }

  .close-btn {
    padding: 0.75rem 2rem;
    background: linear-gradient(135deg, #27ae60, #2ecc71);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 1rem;
  }

  .close-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(39, 174, 96, 0.4);
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideIn {
    from { 
      opacity: 0;
      transform: scale(0.8) translateY(-20px); 
    }
    to { 
      opacity: 1;
      transform: scale(1) translateY(0); 
    }
  }

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-10px);
    }
    60% {
      transform: translateY(-5px);
    }
  }
</style>