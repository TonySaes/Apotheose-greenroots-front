<script>
  import "/src/app.css";
  import { onMount } from "svelte";
  import TreeCard from "$lib/assets/components/TreeCard.svelte";

  // ================================
  // VARIABLES D'ÉTAT
  // ================================
  let trees = [];                // Liste des arbres à afficher
  let campaigns = [];            // Liste des campagnes disponibles
  let selectedCampaign = '';     // ID de la campagne sélectionnée
  let sortOrder = '';            // Ordre de tri (asc, desc ou vide)
  let displayTotal = 0;          // Total animé d’arbres plantés
  let _raf;                      // Référence à requestAnimationFrame pour annulation

  // ================================
  // FONCTION D'ANIMATION DU COMPTEUR
  // ================================
  function animateTo(to, duration = 1000) {
    if (_raf) cancelAnimationFrame(_raf); // Stoppe une éventuelle animation en cours
    const from = Number.isFinite(displayTotal) ? displayTotal : 0;
    const start = performance.now();
    const easeOutCubic = t => 1 - Math.pow(1 - t, 3); // Courbe d'accélération/décélération fluide

    // Fonction appelée à chaque frame
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      displayTotal = Math.round(from + (to - from) * easeOutCubic(progress));
      if (progress < 1) _raf = requestAnimationFrame(tick);
    }

    _raf = requestAnimationFrame(tick);
  }

  // ================================
  // RÉCUPÉRATION DES ARBRES
  // ================================
  async function fetchTrees(campaign_id = null) {
    try {
      trees = []; // Réinitialisation avant nouveau fetch

      // Création des paramètres dynamiques (campagne + tri)
      const params = new URLSearchParams();
      if (campaign_id) params.set('campaign_id', campaign_id);
      if (sortOrder) params.set('sort', sortOrder);

      // Construction de l'URL en fonction des filtres
      const url = params.toString()
        ? `http://localhost:3000/api/trees?${params.toString()}`
        : "http://localhost:3000/api/trees";

      // Requête API
      const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Erreur API :" + response.status);

      const data = await response.json();

      // On gère les deux formats possibles de réponse (obj ou array)
      trees = Array.isArray(data.trees) ? data.trees : data;
      console.log(data.trees[0]);

      // Calcul du total d'arbres financés (stock - quantité)
      const total = trees.reduce((sum, t) => sum + (t.stock - t.quantity || 0), 0);
      animateTo(total); // Animation du compteur
    } catch (error) {
      console.error("Erreur fetchTrees :", error);
    }
  }

  // ================================
  // RÉCUPÉRATION DES CAMPAGNES
  // ================================
  async function fetchCampaigns() {
    try {
      const response = await fetch("http://localhost:3000/api/campaigns", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) throw new Error("Erreur API :" + response.status);

      const data = await response.json();
      campaigns = data.campaigns || data;

      // Tri des campagnes par ordre alphabétique
      campaigns.sort((a, b) => a.name.localeCompare(b.name));
    } catch (error) {
      console.error("Erreur fetchCampaigns :", error);
    }
  }

  // ================================
  // GESTION DES CHANGEMENTS DE FILTRE / TRI
  // ================================
  function handleFilterChange(event) {
    selectedCampaign = event.target.value;
    fetchTrees(selectedCampaign);
  }

  function handleSortChange(event) {
    sortOrder = event.target.value;
    fetchTrees(selectedCampaign);
  }

  // ================================
  // INITIALISATION (onMount)
  // ================================
  onMount(() => {
    fetchCampaigns();
    fetchTrees();
    document.title = "Nos Arbres";
  });
</script>

<!-- ================================
     SECTION PRINCIPALE
================================ -->
<section class="trees-header">
  <div class="tree-catalog-title">
    <h1 class="section-title">Nos Arbres</h1>
    <p class="subtitle">Chaque arbre planté contribue à restaurer la planète</p>
  </div>

  <!-- Statistiques -->
  <div class="trees-stats">
    💚 <strong>{displayTotal.toLocaleString('fr-FR')}</strong>
    arbres déjà plantés grâce à vous
  </div>
</section>

<!-- Filtres -->
 <div class="filters-wrapper">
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
</div>

<!-- Liste des arbres -->
<div class="tree-catalog-container grid-cards">
  {#each trees as tree}
    <TreeCard tree={tree}/>
  {/each}
</div>

<style>

  .tree-catalog-container {
    display: grid;

  }
  .trees-stats {
    text-align: center;
    padding: 2rem;
    font-size: 1.4rem;
    color: #2e6b3a;
    font-weight: 500;
  }

  .trees-stats strong {
    font-size: 1.8rem;
    color: #1c522a;
  }

  .tree-catalog-title {
  font-family: 'Poppins', sans-serif;
  font-size: 2.8rem;
  font-weight: 700;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 2px;
  background: linear-gradient(90deg, #2d572c, #4eb64e, #2d572c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: relative;
  }

  .tree-catalog-title .subtitle {
    margin-top: 0.5rem;
    font-size: 1.2rem;
    font-style: italic;
  }

  .filters-wrapper {
    display: flex;
    justify-content: center;
    margin-bottom: 1rem;
  }

  .filters {
    display: flex;
    justify-content: flex-start;
    gap: 1rem;
    width: 100%;
    max-width: 1500px;
    box-sizing: border-box;
  }

  select {
    padding: 0.5rem 1rem;
    border-radius: 6px;
    border: 1px solid #ccc;
    background-color: #c7c5c5;
    font-size: 1rem;
    cursor: pointer;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  select:hover {
    border-color: #4caf50;
    box-shadow: 0 0 4px rgba(76,175,80,0.3);
  }

  .trees-header {
  background: linear-gradient(180deg, #bcc4bc 0%, #ffffff 100%);
}

  @media (max-width: 768px) {
  .filters {
    flex-direction: column;       /* l’un en dessous de l’autre */
    align-items: center;          /* centrés horizontalement */
    gap: 0.8rem;                  /* petit espace entre eux */
    padding-left: 0;              /* plus besoin de décalage */
    padding-right: 0;
  }

  .filters select {
    width: 90%;                   /* pleine largeur, mais respirant */
    font-size: 0.95rem;
  }
}
</style>