<script>
  import { cart, removeFromCart, updateQuantity, clearCart } from "$lib/stores/cart";
  import { get } from "svelte/store";

  let cartItems = [];
  $: cart.subscribe(value => {
    cartItems = value;
  });

  $: total = cartItems.reduce(
    (sum, item) => sum + (item.price / 100) * item.quantity,
    0
  );
</script>

<h1>Mon panier</h1>

{#if cartItems.length > 0}
  <ul>
    {#each cartItems as item}
      <li>
        <img src={item.image} alt={item.name} width="100" />
        <strong>{item.name}</strong> - {item.price / 100} €
        <input
          type="number"
          min="1"
          bind:value={item.quantity}
          on:change={(e) => updateQuantity(item.id, +e.target.value)}
        />
        <button on:click={() => removeFromCart(item.id)}>❌ Supprimer</button>
      </li>
    {/each}
  </ul>

  <h2>Total : {total.toFixed(2)} €</h2>
  <a href="/checkout" class="btn">On plante !</a>
{:else}
  <p>Votre panier est vide 🛒</p>
{/if}


<style>
  h1 {
    text-align: center;
    margin-bottom: 1.5rem;
    font-size: 2rem;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    margin-bottom: 1rem;
    background: #fafafa;
  }

  li img {
    border-radius: 6px;
  }

  li strong {
    flex: 1;
    font-size: 1.1rem;
  }

  input[type="number"] {
    width: 60px;
    padding: 0.3rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    text-align: center;
  }

  button {
    background: #e74c3c;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  button:hover {
    background: #c0392b;
  }

  h2 {
    margin-top: 2rem;
    text-align: right;
    font-size: 1.4rem;
    color: #2c3e50;
  }

  .btn {
    display: block;
    width: fit-content;
    margin: 1.5rem auto;
    padding: 0.8rem 1.5rem;
    background: #2e7d32;
    color: white;
    border-radius: 6px;
    font-weight: bold;
    text-decoration: none;
    transition: background 0.2s ease;
  }

  .btn:hover {
    background: #1b5e20;
  }

  p {
    text-align: center;
    font-size: 1.1rem;
    margin-top: 2rem;
  }
</style>