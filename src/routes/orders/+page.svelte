<script>
  import "/src/app.css";
  import { onMount } from "svelte";
  import { get } from "svelte/store";
  import { cart } from "$lib/stores/cart";
  import { formatPriceToDisplay } from "$lib/utils/PriceFormatter.js";
  import Payment from "$lib/assets/components/Payment.svelte";

  let cartItems = get(cart);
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
  const requiredFields = [
    "firstname",
    "lastname",
    "mail",
    "address_number",
    "address_streetname",
    "postal_code",
    "city"
  ];
  let errorMsg = "";
  let successMsg = "";
  let billingSaved = false;

  // Helpers
  let touched = Object.fromEntries(requiredFields.map(k => [k, false]));
  const isPresent = (v) => String(v ?? "").trim() !== "";

  function presenceErrors(b) {
    const e = {};
    for (const k of requiredFields) {
      e[k] = isPresent(b[k]) ? null : "Champ requis";
    }
    return e;
  };

  function touchAll() { 
    for (const k of requiredFields) touched[k] = true; 
  };

  // Reactive statements
  $: total = cartItems.reduce((sum, item) => sum + (item.price) * item.quantity, 0);
  $: pErrors = presenceErrors(billing);
  $: isBillingReady = Object.values(pErrors).every(v => v === null);

  // Fetch user data to prefill billing info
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
        throw new Error("Utilisateur introuvable", response.message);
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
      for (const key in billing) {
        if (key !== null && key !== undefined && key !== "" && requiredFields.includes(key)) {
          billingSaved = true;
        }
      }
    } catch (error) {
      console.error("Erreur lors de la récupération de l'utilisateur :", error);
    }
  };

  // API call to update billing info on server
  async function updateBillingInfo() {
    const token = localStorage.getItem('token');
    if (!token) {
        errorMsg = "Vous devez être connecté pour mettre à jour vos informations.";
        setTimeout(() => { errorMsg = ""; }, 5000);
        return;
    }
        try {
          const response = await fetch('http://localhost:3000/api/users/me', {
            method: 'PATCH',
            headers: { 
                'Content-Type': 'application/json', 
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify(billing)
          });
          await response.json();
          if (response.ok) {
            successMsg = "Données mises à jour avec succès.";
            setTimeout(() => { successMsg = ""; }, 3000);
            await fetchCurrentUser(); // Refresh user data
            billingSaved = true;
          } else {
            errorMsg = "Erreur lors de la mise à jour.";
            setTimeout(() => { errorMsg = ""; }, 5000);
          }
        } catch (error) {
        console.error("Erreur updateUserDatas :", error);
        }
    };


  onMount(async () => {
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
      <form 
        class="billing-form" 
        onsubmit={event => { 
          event.preventDefault(); 
          updateBillingInfo(); 
        }}>
        <fieldset class="checkout-section">
          <div class="section-header">
            <h2> Informations personnelles</h2>
          </div>
          <div class="form-grid">
            <div class="input-group">
              <label for="firstname">Prénom *</label>
              <input
                type="text"
                id="firstname"
                bind:value={billing.firstname}
                onblur={() => touched.firstname = true}
                oninput={() => billingSaved = false}
                aria-invalid={touched.firstname && !!pErrors.firstname}
                aria-describedby="firstname-error"
                required />
              {#if touched.firstname && pErrors.firstname}
                <small id="firstname-error" class="field-error">Champ requis</small>
              {/if}
            </div>
            <div class="input-group">
              <label for="lastname">Nom *</label>
              <input
                type="text"
                id="lastname"
                bind:value={billing.lastname}
                onblur={() => touched.lastname = true}
                oninput={() => billingSaved = false}
                aria-invalid={touched.lastname && !!pErrors.lastname}
                aria-describedby="lastname-error"
                required />
              {#if touched.lastname && pErrors.lastname}
                <small id="lastname-error" class="field-error">Champ requis</small>
              {/if}
            </div>
            <div class="input-group full-width">
              <label for="mail">Email *</label>
              <input
                type="email"
                id="mail"
                bind:value={billing.mail}
                onblur={() => touched.mail = true}
                oninput={() => billingSaved = false}
                aria-invalid={touched.mail && !!pErrors.mail}
                aria-describedby="mail-error"
                required />
              {#if touched.mail && pErrors.mail}
                <small id="mail-error" class="field-error">Champ requis</small>
              {/if}
            </div>
            <div class="input-group full-width">
              <label for="phone_number">Téléphone</label>
              <input
                type="tel"
                id="phone_number"
                bind:value={billing.phone_number}
                oninput={() => billingSaved = false} />
            </div>
          </div>
        </fieldset>
        <!-- Address section -->
        <fieldset class="checkout-section">
          <div class="section-header">
            <h2>📍 Adresse de facturation</h2>
          </div>
          <div class="form-grid">
            <div class="input-group">
              <label for="address_number">Numéro d'adresse *</label>
              <input
                type="text"
                id="address_number"
                bind:value={billing.address_number}
                onblur={() => touched.address_number = true}
                oninput={() => billingSaved = false}
                aria-invalid={touched.address_number && !!pErrors.address_number}
                aria-describedby="address_number-error"
                required />
              {#if touched.address_number && pErrors.address_number}
                <small id="address_number-error" class="field-error">Champ requis</small>
              {/if}
            </div>
            <div class="input-group full-width">
              <label for="address_streetname">Adresse complète *</label>
              <input
                type="text"
                id="address_streetname"
                bind:value={billing.address_streetname}
                onblur={() => touched.address_streetname = true}
                oninput={() => billingSaved = false}
                aria-invalid={touched.address_streetname && !!pErrors.address_streetname}
                aria-describedby="address_streetname-error"
                required />
              {#if touched.address_streetname && pErrors.address_streetname}
                <small id="address_streetname-error" class="field-error">Champ requis</small>
              {/if}
            </div>
            <div class="input-group">
              <label for="postal_code">Code postal *</label>
              <input
                type="text"
                id="postal_code"
                bind:value={billing.postal_code}
                onblur={() => touched.postal_code = true}
                oninput={() => billingSaved = false}
                aria-invalid={touched.postal_code && !!pErrors.postal_code}
                aria-describedby="postal_code-error"
                required />
              {#if touched.postal_code && pErrors.postal_code}
                <small id="postal_code-error" class="field-error">Champ requis</small>
              {/if}
            </div>
            <div class="input-group">
              <label for="city">Ville *</label>
              <input
                type="text"
                id="city"
                bind:value={billing.city}
                onblur={() => touched.city = true}
                oninput={() => billingSaved = false}
                aria-invalid={touched.city && !!pErrors.city}
                aria-describedby="city-error"
                required />
              {#if touched.city && pErrors.city}
                <small id="city-error" class="field-error">Champ requis</small>
              {/if}
            </div>
            <!-- <div class="input-group full-width">
              <label for="country">Pays</label>
              <input
                type="text"
                id="country"
                bind:value={billing.country}
                onblur={() => touched.country = true}
                oninput={() => billingSaved = false}
                aria-invalid={touched.country && !!pErrors.country}
                aria-describedby="country-error"
                required />
              {#if touched.country && pErrors.country}
                <small id="country-error" class="field-error">Champ requis</small>
              {/if}
            </div> -->
          </div>
        </fieldset>
        <div class="form-alert" role="alert">
          {#if errorMsg}
            <div class="error-text">{errorMsg}</div>
          {/if}
          {#if successMsg}
            <div class="success-text">{successMsg}</div>
          {/if}
        </div>
        <button type="submit" class="btn">Enregistrer les informations</button>
      </form>

      <!-- Payment section -->
      {#if isBillingReady && billingSaved}
      <Payment
        createIntentUrl="http://localhost:3000/api/payments/create-payment-intent"
        returnPath="/orders/confirm"
      />
      {:else}
        <section class="checkout-section">
          <div class="section-header"><h2>💳 Paiement</h2></div>
          <button
            class="pay-disabled"
            disabled
            onclick={() => touchAll()}
            title="Veuillez compléter les champs requis"
          >
            Complétez les informations requises pour procéder au paiement
          </button>
          <p class="hint">Les champs marqués * sont requis.</p>
        </section>
      {/if}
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
      </section>
    </div>
  </div>
</div>

<style>

  /* Main container */
  .checkout-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem;
    padding-top: 12vh;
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
  /* Form alerts */
  .form-alert{
    min-height: 1.25rem;
    font-size: .95rem;
    color: #0b3d22;
  }
  .error-text{ color: #b30000; margin: 0; }
  .success-text{ color: #0b3d22; margin: 0; }

  /* Buttons */
  .btn{
    display: inline-flex; align-items: center; justify-content: center;
    gap: .4rem;
    padding: .65rem 1.1rem;
    margin-bottom: 1.5rem;
    width: 100%;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid transparent;
    text-decoration: none;
    background: #246e15; color: #fff;
    transition: transform .15s ease, box-shadow .15s ease, filter .15s ease, background-color .15s ease;
  }
  .btn:hover{ 
    transform: translateY(-1px);
    box-shadow: 0 6px 14px rgba(36,110,21,.22);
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
  /* Disabled pay button */
  .field-error { color:#c0392b; font-size:.8rem; margin-top:.25rem; }
  .input-group input[aria-invalid="true"] { border-color:#c0392b; box-shadow:0 0 0 2px rgba(192,57,43,.08); }
  .pay-disabled {
    width:100%; padding:.9rem 1.2rem; border-radius:10px;
    border:1px dashed #ccc; background:#f7f7f7; cursor:not-allowed;
  }
  .hint { font-size:.9rem; color:#7f8c8d; margin-top:.5rem; }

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