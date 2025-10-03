<script>
  import { cart, removeFromCart, updateQuantity, clearCart } from "$lib/stores/cart";
	import { onMount } from "svelte";
  import { get } from "svelte/store";

  // 🛒 TEST DE COMMANDE - Pour voir le design en action
  let cartItems = [
    {
      id: 1,
      name: "Chêne Royal Premium",
      price: 3250, // 32.50€
      quantity: 2,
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
  
  // Commenté temporairement
  // $: cart.subscribe(value => {
  //   cartItems = value;
  // });

  $: total = cartItems.reduce(
    (sum, item) => sum + (item.price / 100) * item.quantity,
    0
  );
  onMount(() => {
    document.title = "Mon Panier - GreenRoots";
  });
</script>

<div class="cart-container">
  <h1>Mon panier</h1>

  {#if cartItems.length > 0}
  <ul>
    {#each cartItems as item}
      <li>
        <img src={item.image} alt={item.name} />
        
        <div class="product-info">
          <strong>{item.name}</strong>
          <div class="price">{item.price / 100} € l'unité</div>
        </div>
        
        <div class="quantity-control">
          <span>Quantité:</span>
          <input
            type="number"
            min="1"
            bind:value={item.quantity}
            on:change={(e) => updateQuantity(item.id, +e.target.value)}
          />
        </div>
        
        <button class="remove-btn" on:click={() => removeFromCart(item.id)}>
          🗑️ Supprimer
        </button>
      </li>
    {/each}
  </ul>

  <div style="text-align: center;">
    <div class="total-section">
      <h2>Total : {total.toFixed(2)} €</h2>
      <a href="/orders" class="checkout-btn">Procéder à la facturation</a>
    </div>
  </div>
  {:else}
    <div class="empty-cart">
      <p>Votre panier est vide 🛒</p>
    </div>
  {/if}
</div>
<style>
  /* Container principal */
  :global(body) {
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    min-height: 100vh;
  }

  /* Container principal de la page - Optimisé */
  .cart-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 1rem; /* Réduit de 2rem à 1rem */
    padding-top: 12vh; /* Espace pour navbar fixe */
    min-height: 100vh;
    box-sizing: border-box;
  }

  h1 {
    text-align: center;
    margin-bottom: 2rem; /* Réduit de 3rem à 2rem */
    font-size: 2.2rem; /* Légèrement réduit */
    font-weight: 300;
    color: #2c3e50;
    text-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  /* Container moderne pour les articles - Plus centré */
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    max-width: 700px; /* Réduit de 900px à 700px */
    margin: 0 auto;
    padding: 0 1rem;
  }

  /* Card moderne pour chaque article - Compacte */
  li {
    background: white;
    border-radius: 12px; /* Réduit de 16px à 12px */
    padding: 1rem; /* Réduit de 1.5rem à 1rem */
    margin-bottom: 1rem; /* Réduit de 1.5rem à 1rem */
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08); /* Ombre plus légère */
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    display: grid;
    grid-template-columns: 100px 1fr auto auto auto; /* Images plus petites */
    gap: 1rem; /* Réduit de 1.5rem à 1rem */
    align-items: center;
  }

  li:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.15);
  }

  /* Image avec effet moderne - Plus compacte */
  li img {
    width: 100px; /* Réduit de 120px à 100px */
    height: 100px; /* Réduit de 120px à 100px */
    object-fit: cover;
    border-radius: 8px; /* Réduit de 12px à 8px */
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08); /* Ombre plus légère */
    transition: transform 0.3s ease;
  }

  li img:hover {
    transform: scale(1.05);
  }

  /* Informations produit */
  .product-info {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  li strong {
    font-size: 1.3rem;
    color: #2c3e50;
    font-weight: 600;
    margin: 0;
  }

  .price {
    font-size: 1.1rem;
    color: #27ae60;
    font-weight: 500;
  }

  /* Input quantité moderne */
  .quantity-control {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: #f8f9fa;
    border-radius: 12px;
    padding: 0.5rem;
  }

  input[type="number"] {
    width: 60px;
    padding: 0.5rem;
    border: none;
    border-radius: 8px;
    text-align: center;
    background: white;
    font-weight: 600;
    box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);
  }

  /* Bouton supprimer moderne */
  .remove-btn {
    background: linear-gradient(135deg, #ff6b6b, #ee5a52);
    color: white;
    border: none;
    padding: 0.75rem 1rem;
    border-radius: 12px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 4px 16px rgba(238, 90, 82, 0.3);
  }

  .remove-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(238, 90, 82, 0.4);
    background: linear-gradient(135deg, #ff5252, #d32f2f);
  }

  /* Total section compacte et fit */
  .total-section {
    width: fit-content; /* S'ajuste au contenu */
    margin: 1.5rem auto 0.5rem auto; /* Marges encore plus réduites */
    padding: 1rem 1.5rem; /* Padding compact */
    background: white;
    border-radius: 8px; /* Plus petit radius */
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06); /* Ombre très légère */
    text-align: center; /* Centré plutôt qu'à droite */
    display: inline-block;
  }

  h2 {
    font-size: 1.4rem; /* Plus petit */
    color: #2c3e50;
    font-weight: 600;
    margin: 0 0 0.75rem 0; /* Petite marge bottom */
  }

  /* Bouton facturation compact */
  .checkout-btn {
    display: inline-block;
    margin-top: 0; /* Pas de marge top */
    padding: 0.75rem 1.5rem; /* Plus compact */
    background: linear-gradient(135deg, #27ae60, #2ecc71);
    color: white;
    border-radius: 6px; /* Plus petit radius */
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
    box-shadow: 0 2px 8px rgba(39, 174, 96, 0.25); /* Ombre plus légère */
    font-size: 1rem; /* Taille normale */
  }

  .checkout-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(39, 174, 96, 0.4);
    background: linear-gradient(135deg, #219a52, #27ae60);
  }

  /* Message panier vide moderne */
  .empty-cart {
    text-align: center;
    padding: 4rem 2rem;
    background: white;
    border-radius: 16px;
    max-width: 450px; /* Légèrement réduit pour cohérence */
    margin: 3rem auto;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }

  .empty-cart p {
    font-size: 1.3rem;
    color: #7f8c8d;
    margin: 0;
  }

  /* Responsive design */
  @media (max-width: 768px) {
    li {
      grid-template-columns: 80px 1fr;
      gap: 1rem;
    }
    
    .quantity-control,
    .remove-btn {
      grid-column: 1 / -1;
      justify-self: center;
      margin-top: 1rem;
    }
    
    h1 {
      font-size: 2rem;
    }
  }
</style>