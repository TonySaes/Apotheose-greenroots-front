<script>
  import { onMount } from "svelte";
  export let params;

  let campaign = [];
  const campaignId = params.id;
  
  // Appel API
  async function fetchCampaign() {
    try {
      const response = await fetch (`http://localhost:3000/api/campaigns/${campaignId}`, {
        method: "GET",
        headers : { "Content-Type": "application/json" }
      });
      if (!response.ok) throw new Error ("Erreur API :" + response.status);

      const data = await response.json();
      campaign= data.campaign
    } catch(err) {
      console.error( "Erreur fetchCampaign :", err)
    }
  }
  function formatDate(dateString) {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  function campaignProgress(trees) {
    if (!trees || trees.length === 0) return 0;

    let totalStock = 0;
    let totalSold = 0;

    for (const tree of trees) {
      const stock = tree.stock || 0;
      const quantity = tree.quantity || 0;
      totalStock += stock;
      totalSold += Math.max(0, stock - quantity);
    }

    return totalStock > 0 ? Math.round((totalSold / totalStock) * 100) : 0;
  }

   onMount(() => {
    fetchCampaign();
  });
</script>

{#if campaign}
  <h1>{campaign.name}</h1>
  <img src={campaign.image} alt={campaign.name} width="400" />
  <h2>Campagne {campaign?.coutry?.name} : jusqu'au {formatDate(campaign.end_date)}</h2>
  <p>{campaign.description}</p>
  <div>
    <p>Objectif</p>
    {#each campaign.trees as tree}
    <p>{tree.stock} {tree.name}</p>
    {/each}
     <div class="progress-bar">  
      <div class="progress" style="width: {campaignProgress(campaign.trees)}%;"></div>
    </div>
    <p>{campaignProgress(campaign.trees)}% de l'objectif atteint</p>
  </div>
{:else}
  <p>Campagne introuvable 🚫</p>
{/if}

<style>
    .progress-bar {
    width: 100%;
    height: 20px;
    background: #ddd;
    border-radius: 10px;
    overflow: hidden;
    margin: 1rem 0;
  }
  .progress {
    height: 100%;
    background: #2e7d32;
    transition: width 0.4s ease;
  }
</style>