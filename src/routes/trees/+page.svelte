<script>
  import "/src/app.css";
  import { onMount } from "svelte";
  import TreeCard from "$lib/assets/components/TreeCard.svelte";

  let trees = [];
  let campaigns = [];
  let selectedCampaign = '';
  let sortOrder = '';
  let displayTotal = 0;
  let _raf;

  // Count animation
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

  // Fetch trees
  async function fetchTrees(campaign_id = null) {
    try {
      trees = [];

      const params = new URLSearchParams();
      if (campaign_id) params.set('campaign_id', campaign_id);
      if (sortOrder) params.set('sort', sortOrder);

      const url = params.toString()
        ? `http://localhost:3000/api/trees?${params.toString()}`
        : "http://localhost:3000/api/trees";

      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Erreur API :" + response.status);

      const data = await response.json();
    
      trees = Array.isArray(data.trees) ? data.trees : data;
      console.log(data.trees[0]);

      // total trees sold
      const total = trees.reduce((sum, t) => sum + (t.stock - t.quantity || 0), 0);
      animateTo(total);
    } catch (error) {
      console.error("Erreur fetchTrees :", error);
    }
  }

  // Fetch campaigns
  async function fetchCampaigns() {
    try {
      const response = await fetch("http://localhost:3000/api/campaigns", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Erreur API :" + response.status);

      const data = await response.json();
      campaigns = data.campaigns || data;
      campaigns.sort((a, b) => a.name.localeCompare(b.name));
    } catch (error) {
      console.error("Erreur fetchCampaigns :", error);
    }
  }

  // Filter & Sort handlers
  function handleFilterChange(event) {
    selectedCampaign = event.target.value;
    fetchTrees(selectedCampaign);
  }

  function handleSortChange(event) {
    sortOrder = event.target.value;
    fetchTrees(selectedCampaign);
  }

  onMount(() => {
    fetchCampaigns();
    fetchTrees();
    document.title = "Nos Arbres";
  });
</script>

<section class="trees-header">
  <div class="tree-catalog-title">
    <h1>Nos Arbres</h1>
    <p class="subtitle">Chaque arbre planté contribue à restaurer la planète</p>
  </div>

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

  <div class="trees-stats">
    💚 <strong>{displayTotal.toLocaleString('fr-FR')}</strong>
    arbres déjà plantés grâce à vous
  </div>
</section>

<div class="tree-catalog-container grid-cards">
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

  .tree-catalog-title {
    font-size: 2.5rem;
    background: linear-gradient(90deg, #36f800, #2e7d32);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-align: center;
    margin: 10vh 0 3rem 0;
    font-weight: 700;
    text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.4),
                 -1px -1px 0 rgba(0, 0, 0, 0.1);
  }

  .tree-catalog-title .subtitle {
    margin-top: 0.5rem;
    font-size: 1.2rem;
    color: #6b6b6b;
    font-style: italic;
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
    background-color: #fff;
    font-size: 1rem;
    cursor: pointer;
  }
</style>