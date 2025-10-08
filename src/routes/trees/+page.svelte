<script>
  import { onMount } from "svelte";
  import TreeCard from "$lib/assets/components/TreeCard.svelte";

  let trees = [];
  let campaigns = [];
  let selectedCampaign = '';
  let current;
  let campaign_id = null;
  let qs = new URLSearchParams();

  
  let displayTotal = 0;
  let _raf; 

  function animateTo(to, duration = 1000) {
    if (_raf) cancelAnimationFrame(_raf);

    const from = Number.isFinite(displayTotal) ? displayTotal : 0;
    const start = performance.now();
    const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      displayTotal = Math.round(from + (to - from) * easeOutCubic(progress));
      if (progress < 1) _raf = requestAnimationFrame(tick);
    }

    _raf = requestAnimationFrame(tick);
  }

  async function fetchTrees(campaign_id = null) {
    try {
      trees = [];
      const url = campaign_id
        ? `http://localhost:3000/api/trees?campaign_id=${campaign_id}`
        : "http://localhost:3000/api/trees";

      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Erreur API :" + response.message);

      const data = await response.json();
      trees = Array.isArray(data.trees) ? data.trees : data;

      
      const primary = trees.reduce(
        (s, t) => s + Math.max((t.quantity ?? 0) - (t.stock ?? 0), 0),
        0
      );
      const fallback = trees.reduce(
        (s, t) => s + Math.max((t.stock ?? 0) - (t.quantity ?? 0), 0),
        0
      );
      const total = primary > 0 ? primary : fallback;

      console.log("Total calculé :", total);
      animateTo(Number.isFinite(total) ? total : 0);
    } catch (error) {
      console.error("Erreur fetchTrees :", error);
    }
  }

  async function fetchCampaigns() {
    try {
      const response = await fetch("http://localhost:3000/api/campaigns", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Erreur API :" + response.message);
      const data = await response.json();
      campaigns = data.campaigns || data;
    } catch (error) {
      console.error("Erreur fetchCampaigns :", error);
    }
  }

  function handleFilterChange(event) {
    selectedCampaign = event.target.value;
    fetchTrees(selectedCampaign);
  }

  onMount(() => {
    if (typeof window !== "undefined") {
      current = new URL(window.location.href);
      campaign_id = Number(current.searchParams.get("campaign_id"));
      selectedCampaign = campaign_id ? String(campaign_id) : "";
    }
    fetchCampaigns();
    fetchTrees(campaign_id);
    document.title = "Nos Arbres";
  });
</script>



<section class="trees-header">
  <div class="tree-catalog-title">
    <h1>Nos Arbres</h1>
    <p class="subtitle">Chaque arbre planté contribue à restaurer la planète</p>
  </div>

  {#if campaigns.length === 0}
    <p class="loading">Chargement des campagnes...</p>
  {/if}

  <select class="select-campaign" bind:value={selectedCampaign} on:change={handleFilterChange}>
    <option value="">Toutes les campagnes</option>
    {#each campaigns as campaign}
      <option value={campaign.id}>{campaign.name}</option>
    {/each}
  </select>

  <div class="trees-stats">
    💚 <strong>{displayTotal.toLocaleString('fr-FR')}</strong>
    arbres déjà plantés grâce à vous
  </div>
</section>

<div class="tree-catalog-container">
  {#each trees as tree}
    <TreeCard tree={tree}/>
  {/each}
</div>

<style>
  
   
  .trees-stats {
    text-align: center;
    padding: 2rem 0 0;
    font-size: 1.4rem;
    color: #2e6b3a;
    font-weight: 500;
  }

  .trees-stats strong {
    font-size: 1.8rem;
    color: #1c522a;
  }

 
 
  .tree-catalog-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); 
  gap: 1.5rem;
  justify-items: center;
  align-content: start;
  width: 100%;
  max-width: 1600px;
  margin: 2rem auto;
  padding: 0 1rem 2rem;
  overflow: visible;
  }

  .tree-catalog-title {
  font-size: 2.5rem;
  background: linear-gradient(
    90deg,
    #36f800 0%,
    #3eee0e 25%,
    #11ec35 45%,
    #dee4de 50%, 
    #48df48 70%,
    #ffffff 90%
  );
  -webkit-background-clip: text; 
  -webkit-text-fill-color: transparent;
  background-clip: text; 
  text-align: center;
  margin: 10vh 0 3rem 0;
  font-weight: 700;

  text-shadow:
    1px 1px 0 rgba(255, 255, 255, 0.4),
  -1px -1px 0 rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
}


  .tree-catalog-title .subtitle {
    margin-top: 0.5rem;
    font-size: 1.2rem;
    color: #6b6b6b;
    font-style: italic;
  }

  .select-campaign {
    display: block;
    margin: 0 auto 2rem auto;
    padding: 0.5rem 0.5rem;
    font-size: .8rem;
    border-radius: 4px;
    background-color: #fff;
    cursor: pointer;
  }

  @media (max-width: 1024px) {
  .tree-catalog-container {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
   .tree-catalog-container {
    grid-template-columns: repeat(2, 1fr); 
  }
}

@media (max-width: 447px) {
  .tree-catalog-container {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); 
  }
}
  
</style>