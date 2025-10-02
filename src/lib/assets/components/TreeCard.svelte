<script>
  export let id;
  export let name;
  export let image;
  export let price;
</script>

<div class="tree-card">
  <img class="tree-img" src={image} alt={"Photo de " + name} />
  <h2>{name}</h2>
  <p>{price} €</p>
  <a href={`/trees/${id}`} class="btn">Voir détails</a>
  <button type="button" class="btn">Ajouter au panier</button>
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
</style>