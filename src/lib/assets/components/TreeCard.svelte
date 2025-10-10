<script>
  import { wishlist, isInWishlist } from "$lib/stores/wishlist.js";
  import { addToCart } from "$lib/stores/cart.js";
  import { isAuthenticated } from "$lib/stores/auth.js";
  import { treeProgress } from "../../utils/ProgressTree.js";
  import { formatPriceToDisplay } from "../../utils/PriceFormatter.js";
  import ProgressBar from "$lib/assets/components/ProgressBar.svelte";

  export let tree;
  let { id, name, image, price, stock, quantity } = tree;
  const wished = isInWishlist(id);

  // format price for display
  $: formattedPrice = formatPriceToDisplay(price);

  // progress percentage
  $: progress = treeProgress(stock, quantity);

  async function toggleWishlist(e) {
    e.stopPropagation();
    if (!isAuthenticated) {
      wishlist.toggleLocal(id);
      return;
    }
    try {
      await wishlist.toggleWithApi(id);
    } catch (err) {
      console.error("Wishlist API error:", err);
    }
  }

</script>

<article 
  class="tree-card"
  itemscope 
  itemtype="http://schema.org/Product"
  aria-labelledby={`tree-title-${id}`}
>
  <!-- Metadata of the product -->
  <meta itemprop="name" content={name} />
  <meta itemprop="image" content={image} />
  <meta itemprop="price" content={price / 100} />
  <meta itemprop="priceCurrency" content="EUR" />
  <meta itemprop="url" content={`/trees/${id}`} />
  <div class="media-wrap">
    <img 
      class="tree-img" 
      src={image} 
      alt={`Arbre ${name}`}
      loading="lazy"
      decoding="async"
      fetchpriority="low"
      itemprop="image" 
    />
    <button
      type="button"
      class="wish-btn"
      aria-pressed={$wished}
      aria-label={$wished ? `Retirer ${name} de ma wishlist` : `Ajouter ${name} à ma wishlist`}
      title={$wished ? "Dans ma wishlist" : "Ajouter à ma wishlist"}
      onclick={toggleWishlist}
    >
      <svg class="heart" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12.1 21.35l-1.1-1.01C5.14 15.2 2 12.28 2 8.99 2 6.42 4.02 4.4 6.59 4.4c1.54 0 3.03.73 3.96 1.86.93-1.13 2.42-1.86 3.96-1.86 2.57 0 4.59 2.02 4.59 4.59 0 3.29-3.14 6.21-8.9 11.35l-1 1.01z"
          class={$wished ? "fill" : "stroke"}
        />
      </svg>
      <span class="sr-only">Wishlist</span>
    </button>
  </div>
  <div class="tree-info">
    <h3 class="tree-name" id={`tree-title-${id}`} itemprop="name">{name}</h3>
    <ProgressBar
  value={treeProgress(tree.stock, tree.quantity)}
  showPercent={true}
/>
  </div>
  <p class="tree-price">Prix unitaire : {formattedPrice}</p>
  <div class="btn-container">
    <a href={`/trees/${id}`} class="btn btn-outline">Voir détails</a>
    <button 
      onclick={() => addToCart(tree)} 
      type="button" 
      class="btn btn-fill"
      aria-label="Ajouter {name} au panier"
    >
      Ajouter  🛒
    </button>
  </div>
</article>

<style>
/* === Tree Card === */
.tree-card {
  background: #b3beae;
  border-radius: 18px;
  overflow: hidden;
  box-shadow:
    0 2px 3px rgba(255, 255, 255, 0.3) inset,
    0 -2px 4px rgba(0, 0, 0, 0.25) inset,
    0 10px 18px rgba(0, 0, 0, 0.25),
    0 5px 10px rgba(0, 0, 0, 0.18),
    0 0 0 1px rgba(0, 0, 0, 0.1);
  transition: all 0.25s ease;
  width: 100%;
  height: auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin: 0rem;
  box-sizing: border-box;
}
  
.tree-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
.tree-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  transition: transform 0.35s ease;
}

.tree-card:hover .tree-img {
  transform: scale(1.03);
}
.tree-info {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-grow: 1;
  flex-shrink: 1;
  min-height: 120px; 
}
.tree-name {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2e7d32;
  text-align: center;
  margin: 0.5rem 0 1rem;
  letter-spacing: 0.5px;
  min-height: 3rem; 
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.tree-price {
  font-size: 1.1rem;
  font-weight: 700;
  text-align: center;
  color: #1b5e20;
  margin-top: 0.5rem;
}
.btn-container {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  gap: 0.5rem;
  padding: 0.5rem;
}
.btn {
  flex: 1;
  text-align: center;
  padding: 0.5rem 0.8rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.25s ease;
  cursor: pointer;
}
.btn-outline {
  border: 2px solid #2e7d32;
  color: #63aa67;
  background: transparent;
}
.btn-outline:hover {
  background: rgba(46, 125, 50, 0.1);
}
.btn-fill {
  border: none;
  background: linear-gradient(90deg, #43a047, #2e7d32);
  color: #fff;
}
.btn-fill:hover {
  background: linear-gradient(90deg, #4caf50, #1b5e20);
}

/* Wishlist UI */
.media-wrap { position: relative; display: grid; aspect-ratio: 4/3; overflow: hidden; display: block; }
.wish-btn {
  position: absolute;
  top: .6rem; right: .6rem;
  width: 44px; height: 44px;
  border: 0; border-radius: 50%;
  z-index: 2;
  contain: paint;
  background: rgba(255,255,255,.85);
  backdrop-filter: blur(6px);
  display: grid; place-items: center;
  cursor: pointer;
  transition: transform .15s ease, background .2s ease, box-shadow .2s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,.15);
}
.wish-btn:hover { transform: scale(1.06); }
.wish-btn:active { transform: scale(.98); }
.wish-btn:focus-visible { outline: 2px solid #2e7d32; outline-offset: 2px; }

.heart { width: 22px; height: 22px; }
.stroke { fill: none; stroke: #2e7d32; stroke-width: 2; }
.fill { fill: #e53935; }

.sr-only {
  position: absolute !important;
  width: 1px; height: 1px;
  padding: 0; margin: -1px; overflow: hidden;
  clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}
  
@media (max-width: 768px) {
  .tree-card {
    height: clamp(380px, 70vw, 460px);
  }
}


</style>