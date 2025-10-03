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
  <h3 class="tree-name" id={`tree-title-${id}`} itemprop="name">{name}</h3>
  <p class="progress-text" >{progress}% de l'objectif atteint</p>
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
  <p class="tree-price">Prix unitaire : {formattedPrice}</p>
  <div class="btn-container">
    <a href={`/trees/${id}`} class="btn">Voir détails</a>
    <button 
      on:click={() => addToCart(tree)} 
      type="button" 
      class="btn"
      aria-label="Ajouter {name} au panier"
    >
      Ajouter au panier
    </button>
  </div>
</article>


<style>
  /* === TREE CARD === */
  .tree-card {
    flex: 1 1 0%;
    border: 1px solid #ccc;
    border-radius: 8px;
    text-align: center;
    height: auto;
    max-width: 25%;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    background-color: #E8EAE7;
  }
  .tree-card:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transform: translateY(-5px);
    transition: all 0.3s ease;
    background: linear-gradient(135deg, #E8EAE7, #DBFEDC);
  }
  .tree-img {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
  }
  .tree-name {
    background-color: #9d9d9d62;
    text-align: center;
    display: flex;
    font-size: large;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 10%;
    color: white;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tree-price {
    font-size: 1.2rem;
    margin: 0.5rem 0;
    text-decoration: underline;
    align-self: flex-start;
    margin-left: 1rem;
    margin-bottom: 1rem;
  }
  .btn-container {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    width: 90%;
    margin-top: auto;
    padding: 1rem 0;
    margin : 0 1rem;
  }
  .btn {
    display: inline-block;
    text-decoration: none;
    color: white;
    background: #2e7d32;
    padding: 0.2rem 1rem;
    border-radius: 4px;
    font-weight: bold;
    border-radius: 10px 0px 10px 0px;
  }
  .btn:hover {
    background: #1b5e20;
  }

  /* === PROGRESS BAR === */
   .progress-bar {
    width: 80%;
    height: 15px;
    background: #ddd;
    border-radius: 10px;
    overflow: hidden;
    margin : 1rem;
  }
  .progress {
    height: 100%;
    background: #2e7d32;
    transition: width 0.3s ease;
  }
</style>