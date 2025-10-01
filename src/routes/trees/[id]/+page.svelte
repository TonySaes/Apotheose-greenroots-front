<script>
  import { onMount } from "svelte";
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
  });
</script>

{#if tree}
  <hgroup>
    <h1>{tree.name}</h1>
    <h2>{tree.latin_name}</h2>
  </hgroup>
  <img src={tree.image} alt={tree.name} width="400" />
  <p>{tree?.specie?.description}</p>
  <p><strong>{tree.price/100} €</strong></p>
{:else}
  <p>Arbre introuvable 🚫</p>
{/if}