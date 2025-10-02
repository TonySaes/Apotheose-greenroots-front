<script>
  import { onMount } from "svelte";
  import TreeCard from "../../lib/assets/components/TreeCard.svelte";

  let trees = [];


  // Appel API
  async function fetchTrees() {
    try {
      const response = await fetch('http://localhost:3000/api/trees', {
        method: 'GET',
        headers: { "Content-Type": "application/json" }
      });
      if (!response.ok) throw new Error ("Erreur API :" + response.status);
      
      const data = await response.json();
      trees = data.trees
    } catch (err) {
      console.error( "Erreur fetchTrees :", err)
    }
  }
  
  onMount(()=> {
    fetchTrees()
  });

</script>

<h1>Nos Arbres</h1>

<div class="grid">
  {#each trees as tree}
    <TreeCard 
      id={tree.id}
      name={tree.name}
      price={tree.price}
      image={tree.image}
      stock={tree.stock}
      quantity={tree.quantity}
    />
  {/each}
</div>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1rem;
    margin-top: 2rem;
  }

  h1 {
		font-size: 2.5rem;
		background: linear-gradient(90deg, #246e15, #000000);
		-webkit-background-clip: text; /* nécessaire pour Chrome, Safari */
		-webkit-text-fill-color: transparent; /* rend le texte transparent pour laisser apparaître le bg */
		background-clip: text; /* support expérimental sur Firefox */
		color: transparent; /* fallback */
		margin-bottom: 2rem;
	}
</style>