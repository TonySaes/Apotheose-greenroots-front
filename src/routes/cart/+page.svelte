<script>
  import { cart, removeFromCart, updateQuantity } from "$lib/stores/cart";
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