<script>
  import { treeProgress } from "../../utils/ProgressTree.js"
  import { addToCart } from "$lib/stores/cart.js"
  import { formatPriceToDisplay } from "../../utils/PriceFormatter.js"

  export let tree;
  let { id, name, image, price, stock, quantity } = tree;

  // format price for display
  $: formattedPrice = formatPriceToDisplay(price);

  // progress percentage
  $: progress = treeProgress(stock, quantity);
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

  <img 
    class="tree-img" 
    src={image} 
    alt={`Arbre ${name}`}
    loading="lazy"
    decoding="async"
    fetchpriority="low"
    itemprop="image" 
  />
  <div class="tree-info">
    <h3 class="tree-name" id={`tree-title-${id}`} itemprop="name">{name}</h3>
    <div class="progress-section">
      <div 
        class="progress-bar"
        role="progressbar" 
        aria-valuenow={progress} 
        aria-valuemin="0" 
        aria-valuemax="100" 
        aria-label="Progression de la plantation"
      >
        <div class="progress" style="width: {progress}%"></div>
      </div>
      <p class="progress-text" >{progress}% de l'objectif atteint</p>
    </div>
  </div>
  <p class="tree-price">Prix unitaire : {formattedPrice}</p>
  <div class="btn-container">
    <a href={`/trees/${id}`} class="btn btn-outline">Voir détails</a>
    <button 
      on:click={() => addToCart(tree)} 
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
  background: #ffffff;
  width : 100%;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
  transition: all 0.25s ease;
  flex: 1 1 340px;
  max-width: 320px;
  display: flex;
  flex-direction: column;
 margin: 1rem;
}
.tree-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
.tree-img {
  width: 100%;
  height: 420px;
  object-fit: cover;
  border-bottom: 3px solid #e6e6e6;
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
}
.tree-name {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2e7d32;
  text-align: center;
  margin: 0.5rem 0 1rem;
  letter-spacing: 0.5px;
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
  
/* === Progress Bar === */
.progress-section {
  margin: 0.5rem 0;
}
.progress-bar {
  background: #e0e0e0;
  border-radius: 999px;
  height: 10px;
  overflow: hidden;
  margin-bottom: 0.3rem;
}
.progress {
  height: 100%;
  background: linear-gradient(90deg, #43a047, #2e7d32);
  transition: width 0.4s ease;
}
.progress-text {
  font-size: 0.85rem;
  font-weight: 600;
  text-align: center;
  color: #444;
}
/* Responsive */
@media (max-width: 700px) {
  .tree-card {
    max-width: 100%;
  }
}
</style>