<script>
  import { treeProgress } from "../../utils/ProgressTree.js"
  import { addToCart } from "$lib/stores/cart.js"
  export let tree;
  let { id, name, image, price, stock, quantity } = tree;
</script>

<div class="tree-card">
  <img class="tree-img" src={image} alt={"Photo de " + name} />
  <h2 class="tree-name">{name}</h2>
  <p>{treeProgress(stock, quantity)}% de l'objectif atteint</p>
  <div class="progress-bar">
    <div class="progress" style="width: {treeProgress(stock, quantity)}%"></div>
  </div>
  <p class="tree-price">Prix unitaire : {price/100} €</p>
  <div class="btn-container">
    <a href={`/trees/${id}`} class="btn">Voir détails</a>
    <button on:click={() => addToCart(tree)} type="button" class="btn">Ajouter au panier</button>
  </div>
</div>


<style>
  .tree-card {
    flex: 1 1 0%;
    border: 1px solid #ccc;
    border-radius: 8px;
    text-align: center;

    background: #fff;
    width:100%; 
  }

  .tree-img {
    max-width: 100%;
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