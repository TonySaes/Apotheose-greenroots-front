<script>
  import { cart } from "$lib/stores/cart";
  import { get } from "svelte/store";

  let cartItems = get(cart);
  let total = cartItems.reduce((sum, item) => sum + (item.price / 100) * item.quantity, 0);

  let billing = {
    firstname: "",
    lastname: "",
    address: "",
    city: "",
    zip: "",
    country: "",
  };

  function confirmOrder() {
    const order = {
      items: cartItems,
      total,
      billing,
      paymentMethod: "card"
    };
    console.log("Commande envoyée :", order);

    
  }
</script>

<h1>Finaliser ma commande</h1>


<section>
  <h2>Mon panier</h2>
  {#each cartItems as item}
    <p>{item.name} × {item.quantity} — {(item.price / 100 * item.quantity).toFixed(2)} €</p>
  {/each}
  <h3>Total : {total.toFixed(2)} €</h3>
</section>


<section>
  <h2>Informations de facturation</h2>
  <form>
    <input placeholder="Prénom" bind:value={billing.firstname} />
    <input placeholder="Nom" bind:value={billing.lastname} />
    <input placeholder="Adresse" bind:value={billing.address} />
    <input placeholder="Ville" bind:value={billing.city} />
    <input placeholder="Code postal" bind:value={billing.zip} />
    <input placeholder="Pays" bind:value={billing.country} />
  </form>
</section>


<section>
  <h2>Méthode de paiement</h2>
  <label><input type="radio" name="payment" checked /> Carte bancaire</label>
  <label><input type="radio" name="payment" /> PayPal</label>
</section>


<button on:click={confirmOrder}>On plante !</button>

<style>
  h1 {
    text-align: center;
    margin-bottom: 2rem;
  }

  section {
    background: #f9f9f9;
    border: 1px solid #ddd;
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 2rem;
  }

  h2 {
    margin-bottom: 1rem;
    color: #2e7d32;
  }

 
  section p {
    margin: 0.3rem 0;
  }

  h3 {
    margin-top: 1rem;
    font-size: 1.2rem;
    color: #333;
  }

  form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  input {
    padding: 0.6rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    width: 100%;
  }

  label {
    display: block;
    margin-bottom: 0.5rem;
    cursor: pointer;
  }

  input[type="radio"] {
    margin-right: 0.5rem;
  }

  
  button {
    display: block;
    margin: 0 auto;
    background: #2e7d32;
    color: white;
    font-weight: bold;
    padding: 0.8rem 2rem;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.3s ease;
  }

  button:hover {
    background: #1b5e20;
  }
</style>