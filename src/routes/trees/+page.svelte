<script>
  import { onMount } from "svelte";
  import TreeCard from "../../lib/assets/components/TreeCard.svelte";
  let trees = [];
  let campaigns = [];
  let selectedCampaign = '';

  // const current = new URL(window.location.href);
  // const campaign_id = Number(current.searchParams.get('campaign_id'));
  // const qs = new URLSearchParams({campaign_id: String(campaign_id)});
  let current;
  let campaign_id = null;
  let qs = new URLSearchParams();
  let sortOrder = '';


  // Appel API
  async function fetchTrees(campaign_id = null) {
    try {
      trees = [];

      const params = new URLSearchParams();
      if (campaign_id) params.set('campaign_id', campaign_id);
      if (sortOrder) params.set('sort', sortOrder);

      const url = params.toString()
        ? `http://localhost:3000/api/trees?${params.toString()}`
        : `http://localhost:3000/api/trees`;

      // Query param to filter by campaign ID
      // if (campaign_id) {
      //   qs.set('campaign_id', campaign_id);
        const response = await fetch(url, {
          method: 'GET',
          headers: { "Content-Type": "application/json" }
        });
        
        if (!response.ok) throw new Error ("Erreur API :" + response.status);
          
        const data = await response.json();
        trees = data.trees;
      //   return;
      // }
      // const response = await fetch('http://localhost:3000/api/trees', {
      //   method: 'GET',
      //   headers: { "Content-Type": "application/json" }
      // });
      // if (!response.ok) throw new Error ("Erreur API :" + response.status);
      
      // const data = await response.json();
      // trees = data.trees
    } catch (err) {
      console.error( "Erreur fetchTrees :", err)
    }
  }

  async function fetchCampaigns() {
    const response = await fetch('http://localhost:3000/api/campaigns', {
      method: 'GET',
      headers: { "Content-Type": "application/json" }
    });
    if (!response.ok) throw new Error ("Erreur API :" + response.status);

    const data = await response.json();
    campaigns = data.campaigns;
    campaigns.sort((a, b) => a.name.localeCompare(b.name));
  }

  function handleFilterChange(event) {
    selectedCampaign = event.target.value;

    fetchTrees(selectedCampaign);
  }

  function handleSortChange(event) {
    sortOrder = event.target.value;
    fetchTrees(selectedCampaign);
  }

  onMount(() => {
    if (typeof window !== 'undefined') {
      current = new URL(window.location.href);
      campaign_id = Number(current.searchParams.get('campaign_id'));
      selectedCampaign = campaign_id ? String(campaign_id) : '';
    }
    fetchCampaigns().then(() => {
      console.log("Campagnes chargées :", campaigns);
    }).catch((err) => console.error("Erreur fetchCampaigns :", err));

    fetchTrees(campaign_id).then(() => {
      console.log("Arbres chargés :", trees);
    }).catch((err) => console.error("Erreur fetchTrees :", err));

    document.title = "Nos Arbres";
  });

</script>

<h1 class="tree-catalog-title">Nos Arbres</h1>

{#if campaigns.length === 0}
  <p style="color:white; text-align:center;">Chargement des campagnes...</p>
{/if}

<!-- <select class="select-campaign" bind:value={selectedCampaign} on:change={handleFilterChange}>
  <option value="">Toutes les campagnes</option>
  {#each campaigns as campaign}
    <option value={campaign.id}>{campaign.name}</option>
  {/each}
</select> -->
<div class="filters">
  <select bind:value={selectedCampaign} on:change={handleFilterChange}>
    <option value="">Toutes les campagnes</option>
    {#each campaigns as campaign}
      <option value={campaign.id}>{campaign.name}</option>
    {/each}
  </select>

  <select bind:value={sortOrder} on:change={handleSortChange}>
    <option value="">Tri par défaut</option>
    <option value="asc">Prix croissant</option>
    <option value="desc">Prix décroissant</option>
  </select>
</div>

<div class="tree-catalog-container">
  {#each trees as tree}
    <TreeCard tree={tree}/>
  {/each}
</div>

<style>
  .tree-catalog-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); 
    gap: 1.5rem;
    width: 100%;
    padding: 2rem;
  }
  :global(.tree-catalog-container .tree-card) {
    max-width: none;
    width: 100%;
  }
  .tree-catalog-title {
    font-size: 2,5rem;
    background: linear-gradient(90deg, #246e15, #000000);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: transparent;
    text-align: center;
    margin: 15vh 0 3rem 0;
  }

  .filters {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  select {
    padding: 0.5rem 1rem;
    border-radius: 6px;
    border: 1px solid #ccc;
    background-color: #f9f9f9;
    font-size: 1rem;
    cursor: pointer;
  }
</style>