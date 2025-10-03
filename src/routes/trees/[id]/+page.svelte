<script>

  import { onMount } from "svelte";
  import { addToCart } from "$lib/stores/cart.js"
  import { treeProgress } from "$lib/utils/ProgressTree.js"
  export let params;


  let tree = [];
  const treeId = params.id;
  
  // Appel API
  async function fetchTree() {
    try {
      const response = await fetch (`http://localhost:3000/api/trees/${treeId}`, {
        method: "GET",
        headers : { "Content-Type": "application/json" }
      });
      if (!response.ok) throw new Error ("Erreur API :" + response.status);


      const data = await response.json();
      tree= data.tree
    } catch(err) {
      console.error( "Erreur fetchTree :", err)
    }
  }

   onMount(() => {
    fetchTree();
    document.title = tree ? tree.name : "Détails de l'arbre";
  });
</script>

{#if tree}
  <hgroup>
    <h1>{tree.name}</h1>
    <h2>{tree.latin_name}</h2>
  </hgroup>
  <img src={tree.image} alt={tree.name} width="400" />
  <p>{tree?.specie?.description}</p>
  <a href="/campaigns/{tree.campaign_id}">{tree?.campaign?.name}</a>
  <p>{treeProgress(tree.stock, tree.quantity)}% de l'objectif atteint</p>
  <div class="progress-bar">
    <div class="progress" style="width: {treeProgress(tree.stock, tree.quantity)}%"></div>
  </div>
  <p><strong>{tree.price/100} €</strong></p>
  <button on:click={() => addToCart(tree)}>Ajouter au panier</button>
{:else}
  <p>Arbre introuvable 🚫</p>
{/if}

<style>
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