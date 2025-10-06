<script>
  import { onMount } from "svelte";
  import { addToCart } from "$lib/stores/cart.js";
  import { treeProgress } from "$lib/utils/ProgressTree.js";
  import { formatPriceToDisplay } from "$lib/utils/PriceFormatter.js";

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
    document.title = "Détails de l'arbre - GreenRoots";
  });
</script>

{#if tree}
<section class="tree-detail" itemscope itemtype="http://schema.org/Product">
  <div class="tree-detail__media">
    <img src={tree.image} alt={tree.name} itemprop="image" loading="eager" />
  </div>

  <div class="tree-detail__info">
    <hgroup class="tree-detail__titles">
      <h1 itemprop="name">{tree.name}</h1>
      <h2 class="latin">{tree.latin_name}</h2>
    </hgroup>

    <div class="buy-panel">
      <p class="price"><strong>{formatPriceToDisplay(tree.price)}</strong></p>
      <button class="btn-primary" onclick={() => addToCart(tree)}>
        Ajouter au panier
      </button>
      <p class="stock-hint">{tree.stock-tree.quantity} / {tree.stock} financés</p>
    </div>

    <div class="progress-wrap">
      <p class="progress-label">{treeProgress(tree.stock, tree.quantity)}% de l'objectif atteint</p>
      <div 
        class="progress-bar"
        role="progressbar" 
        aria-valuenow={treeProgress(tree.stock, tree.quantity)} 
        aria-valuemin="0" 
        aria-valuemax="100" 
        aria-label="Progression de la plantation"
      >
        <div class="progress" style="width: {treeProgress(tree.stock, tree.quantity)}%"></div>
      </div>
    </div>

    <article class="description" itemprop="description">
      <p>{tree?.specie?.description}</p>
    </article>

    <p class="campaign-link">
      <a href="/campaigns/{tree.campaign_id}">{tree?.campaign?.name}</a>
      <a href="/trees">Retour</a>
    </p>
  </div>

  <!-- Sticky CTA mobile -->
  <div class="sticky-cta" role="region" aria-label="Actions rapides">
    <span class="sticky-cta__price">{formatPriceToDisplay(tree.price)}</span>
    <button class="btn-primary" onclick={() => addToCart(tree)}>Ajouter au panier</button>
  </div>
</section>
{:else}
  <p>Arbre introuvable 🚫</p>
{/if}

<style>
.tree-detail {
  /* locals tokens */
  --gr-green: #2e7d32;           
  --gr-green-hover: #1b5e20;     
  --gr-text: #0f172a;            
  --gr-muted: #64748b;           
  --radius: 18px;                
  --shadow: 0 8px 24px rgba(0,0,0,.12);

  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: clamp(1rem, 3.5vw, 2rem);
  align-items: start;
  max-width: min(1100px, 92vw);
  margin: clamp(1rem, 2vw, 2rem) auto;
  padding: clamp(1rem, 2vw, 1.5rem);
  background: #fff;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  color: var(--gr-text);
}

/* Image */
.tree-detail__media {
  position: relative;
  overflow: hidden;
  border-radius: 14px;
  aspect-ratio: 4 / 3;
  background: #f1f5f9;
}
.tree-detail__media img {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  transform: scale(1);
  transition: transform .35s ease;
}
.tree-detail__media:hover img {
  transform: scale(1.03);
}

/* Info */
.tree-detail__info { 
  display: grid; 
  gap: 1rem; 
}
.tree-detail__titles h1 {
  font-size: clamp(1.6rem, 3.5vw, 2rem);
  line-height: 1.15;
  background: linear-gradient(90deg, #246e15, #000);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin: 0 0 .25rem 0;
}
.tree-detail__titles .latin {
  font-size: clamp(1rem, 2.2vw, 1.125rem);
  font-style: italic;
  color: var(--gr-muted);
  margin: 0;
}

/* Purchase block */
.buy-panel {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: .75rem 1rem;
  align-items: center;
}
.price {
  grid-column: 1 / -1;
  font-size: clamp(1.25rem, 2.8vw, 1.6rem);
  margin: 0;
}
.btn-primary {
  appearance: none;
  border: 0;
  border-radius: 999px;
  padding: .75rem 1.1rem;
  font-weight: 600;
  background: var(--gr-green);
  color: #fff;
  box-shadow: 0 4px 14px rgba(46,125,50,.25);
  cursor: pointer;
  transition: transform .15s ease, box-shadow .2s ease, filter .2s ease, background .2s ease;
}
.btn-primary:hover { 
  background: var(--gr-green-hover);
  transform: translateY(-1px);
  box-shadow: 0 8px 22px rgba(46,125,50,.28);
}
.btn-primary:active { transform: translateY(0); }
.btn-primary:focus-visible {
  outline: 2px solid var(--gr-green);
  outline-offset: 3px;
}
.stock-hint {
  margin: 0;
  color: var(--gr-muted);
  font-size: .95rem;
}

/* Progress bar */
.progress-wrap { display: grid; gap: .35rem; }
.progress-label { 
  margin: 0; 
  font-size: .95rem; 
  color: var(--gr-muted); 
}
.progress-bar {
  width: 100%;
  height: 14px;
  background: #e2e8f0;
  border-radius: 999px;
  overflow: hidden;
}
.progress {
  height: 100%;
  background: var(--gr-green);
  transition: width .3s ease;
}

/* Campaign section */
.campaign-link {
  display : flex;
  justify-content: space-between;
  margin-bottom: 4rem;
}
.description p { 
  margin: 0; 
  line-height: 1.6; 
}
.campaign-link a {
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  font-weight: 600;
  text-decoration: none;
  color: var(--gr-green);
  padding-bottom: 2px;
  border-bottom: 2px solid transparent;
  transition: color .2s ease, border-color .2s ease, gap .2s ease;
}
.campaign-link a:hover {
  color: var(--gr-green-hover);
  border-color: currentColor;
  gap: .35rem;
}

/* Sticky CTA (mobile) */
.sticky-cta {
  position: sticky;
  bottom: 0;
  display: none;          
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  padding: .75rem 1rem;
  background: rgba(255,255,255,.92);
  backdrop-filter: saturate(180%) blur(8px);
  border-top: 1px solid #e2e8f0;
}
.sticky-cta__price { 
  font-weight: 700;
  font-size: 1.05rem;
}


@media (max-width: 720px) {
  .sticky-cta { 
    display: flex; 
    bottom: -4rem;
  }
  .buy-panel .btn-primary { display: none; }
  .tree-detail { grid-template-columns: 1fr; margin-top: 5rem;}
  .tree-detail__media { aspect-ratio: 16 / 9; }
  .tree-detail__info { gap: .75rem; }
  .tree-detail__titles h1 { font-size: 1.5rem; }
  .tree-detail__titles .latin { font-size: 1rem; }
  .buy-panel { grid-template-columns: 1fr; text-align: center; }
  .price { font-size: 1.25rem; }
  .progress-bar { height: 12px; }
} 
</style>