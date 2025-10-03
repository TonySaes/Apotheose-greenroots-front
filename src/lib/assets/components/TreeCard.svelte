<script>
  import { treeProgress } from "../../utils/ProgressTree.js";
  import { addToCart } from "$lib/stores/cart.js";

  export let tree;
  let { id, name, image, price, stock, quantity } = tree;
</script>

<div class="tree-card" aria-label={`Infos sur ${name}`}>
  <img class="tree-img" src={image} alt={"Photo de " + name} />
  <div class="tree-info">
    <h2 class="tree-name">{name}</h2>

    <div class="progress-bar">
      <div class="progress" style="width: {treeProgress(stock, quantity)}%"></div>
    </div>
    <p class="progress-text">{treeProgress(stock, quantity)}% de l'objectif atteint</p>

    <p class="tree-price">Prix : {(price/100).toFixed(2)} €</p>

    <div class="btn-container">
      <a href={`/trees/${id}`} class="btn">Voir détails</a>
      <button on:click={() => addToCart(tree)} type="button" class="btn">Ajouter</button>
    </div>
  </div>
</div>

<style>
  .tree-card {
    position: relative;
    overflow: hidden;
    background-color: #dfe1e2;
    transition: transform .2s ease, box-shadow .2s ease;
    flex: 1 1 200px;
    aspect-ratio: 3 / 4;
    max-width: 300px;
  
  }

  .tree-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  }

  .tree-img {
    width: 100%;
    height: 60%;
    object-fit: cover;
    display: block;
    border-bottom: 3px solid #eee;
  }
  .tree-card:hover .tree-img,
  .tree-card:focus-within .tree-img {
    transform: scale(1.02);
  }


.tree-info {
  padding: 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}


  .tree-name {
    font-size: 1.1rem;
    font-weight: 700;
    background: rgba(0,0,0,.25);
    margin: 0;
    padding: 0.5rem 0.75rem;
    position: absolute;
    top: 0;
    left: 0;
    text-align: center;
    width: 100%;
  }

  .progress-bar {
    width: 100%;
  height: 10px;
  background: #ddd;
  border-radius: 6px;
  overflow: hidden;

  }
  .progress {
    height: 100%;
    background: #2e7d32;
    transition: width .4s ease;
  }

  .progress-text {
    font-weight: 700;
    text-align: center;
    
  }

  .tree-price {
    font-size: 1rem;
    font-weight: 600;
    text-align: center;
  }

  .btn-container {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
  }

  .btn {
    pointer-events: auto;            
    text-decoration: none;
    background: linear-gradient(to right, #4dd141, #5cecd9a6);
    color: #fff;
    padding: .2rem .8rem;
    border-radius: 12px 12px 12px 12px;
    border-bottom: 2px solid #00000055;
    font-weight: bold;
    font-size: 0.9rem;
  }

  .btn:hover {
    background: #1b5e20;
  }
</style>