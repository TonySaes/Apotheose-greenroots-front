<script>
  import { treeProgress } from "../../utils/ProgressTree.js"
  export let id;
  export let name;
  export let image;
  export let price;
  export let stock;
  export let quantity; 
</script>

<div class="tree-card">
  <img class="tree-img" src={image} alt={"Photo de " + name} />
  <h2>{name}</h2>
  <p>{treeProgress(stock, quantity)}% de l'objectif atteint</p>
  <div class="progress-bar">
    <div class="progress" style="width: {treeProgress(stock, quantity)}%"></div>
  </div>
  <p>{price/100} €</p>
  <div class="button-container">
  <a href={`/trees/${id}`} class="btn">Voir détails</a>
  <button type="button" class="btn">Ajouter au panier</button>
  </div>
</div>


<style>
  .tree-card {
    border: 1px solid #ccc;
    padding: 1rem;
    border-radius: 8px;
    text-align: center;
    background: #fff;
    width:100%; 
  }

  .tree-img {
    max-width: 100%;
    height: auto;
    border-radius: 4px;
  }

  .btn {
    display: none;
  }

.button-container {
    display: flex;
    margin-top: 1rem;
  }

  .tree-card:hover .btn {
    all : unset;
    cursor : pointer;
    display:inline-block;
    text-decoration: none;
    width: 40%;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 15px 0 15px 0;
    border-bottom: 2px solid #000000bb;
    font-weight: bold;
    background: linear-gradient(to right, #2e7d32, #2e7d32a6)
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