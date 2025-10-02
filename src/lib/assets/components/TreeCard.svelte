<script>
  import { addToCart } from "$lib/stores/cart.js"
  import { treeProgress } from "../../utils/ProgressTree.js"
  export let tree;

  const { id, name, image, price, stock, quantity } = tree;
</script>

<div class="tree-card">
  <img class="tree-img" src={image} alt={"Photo de " + name} />
  <h2>{name}</h2>
  <p>{treeProgress(stock, quantity)}% de l'objectif atteint</p>
  <div class="progress-bar">
    <div class="progress" style="width: {treeProgress(stock, quantity)}%"></div>
  </div>
  <p>{price/100} €</p>
  <a href={`/trees/${id}`} class="btn">Voir détails</a>
  <button on:click={() => addToCart(tree)}>Ajouter au panier</button>
</div>


<style>
  .tree-card {
    border: 1px solid #ccc;
    padding: 1rem;
    border-radius: 8px;
    text-align: center;
    background: #fff;
  }

  .tree-img {
    max-width: 100%;
    height: auto;
    border-radius: 4px;
  }

  .btn {
    display: inline-block;
    text-decoration: none;
    color: white;
    background: #2e7d32;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-weight: bold;
  }

  .btn:hover {
    background: #1b5e20;
  }
   .progress-bar {
    width: 100%;
    height: 15px;
    background: #ddd;
    border-radius: 10px;
    overflow: hidden;
    margin: 0.5rem 0;
  }
  .progress {
    height: 100%;
    background: #2e7d32;
    transition: width 0.3s ease;
  }
</style>