<script>
  import { onMount } from "svelte";
  import TreeCard from "../../lib/assets/components/TreeCard.svelte";

  let trees = [];
  const current = new URL(window.location.href);
  const campaign_id = Number(current.searchParams.get('campaign_id'));
  const qs = new URLSearchParams({campaign_id: String(campaign_id)});

  // Appel API
  async function fetchTrees() {
    try {
      // Query param to filter by campaign ID
      if (campaign_id) {
        qs.set('campaign_id', campaign_id);
        const response = await fetch(`http://localhost:3000/api/trees?${qs.toString()}`, {
          method: 'GET',
          headers: { "Content-Type": "application/json" }
          });
          if (!response.ok) throw new Error ("Erreur API :" + response.status);
          
          const data = await response.json();
          trees = data.trees;
          return;
      }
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

  onMount(() => {
    fetchTrees();
    document.title = "Nos Arbres";
  });

</script>

<h1 class="tree-catalog-title">Nos Arbres</h1>
<div class="tree-catalog-container">
  {#each trees as tree}
    <TreeCard tree={tree}/>
  {/each}
</div>

<style>
  .tree-catalog-container {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    margin-bottom: 2rem;
  }

 /* Override in catalog */
  :global(.tree-catalog-container .tree-card) {
    max-width: none;
    width: 100%;
  }
  .tree-catalog-title {
    font-size: 2.5rem;
    background: linear-gradient(90deg, #246e15, #000000);
    -webkit-background-clip: text; /* Chrome, Safari */
    -webkit-text-fill-color: transparent; /* make text transparent to show background */
    background-clip: text; /* experimental support on Firefox */
    color: transparent; /* fallback */
    text-align: center;
    margin: 15vh 0 3rem 0;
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