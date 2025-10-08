<script>
  import ProgressBar from "$lib/assets/components/ProgressBar.svelte";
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
      if (!response.ok) throw new Error ("Erreur API :" + response.message);
      const data = await response.json();
      tree= data.tree
    } catch(error) {
      console.error( "Erreur fetchTree :", error)
    }
  }
  
   onMount(() => {
    fetchTree();
    document.title = "Détails de l'arbre - GreenRoots";
  });
</script>



{#if tree}
<div class="tree-detail-wrapper">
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

    <ProgressBar
      value={treeProgress(tree.stock, tree.quantity)}
      showPercent={true}
    />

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
</div>
{:else}
  <p>Arbre introuvable 🚫</p>
{/if}

<style>
.tree-detail-wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: calc(100vh - 200px);
  padding: 2rem 1rem;
}

.tree-detail {
  /* locals tokens */
  --gr-green: #2e7d32;           
  --gr-green-hover: #1b5e20;     
  --gr-text: #0f172a;            
  --gr-muted: #64748b;           
  --radius: 20px;                
  --shadow: 0 12px 32px rgba(0,0,0,.15), 0 4px 16px rgba(0,0,0,.08);
  
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: clamp(1rem, 3.5vw, 2rem);
  align-items: start;
  max-width: min(1600px, 98vw);
  margin: clamp(1rem, 1vw, 1.5rem) auto;
  padding: clamp(1.5rem, 3vw, 2.5rem);
  background: linear-gradient(135deg, #ffffff 0%, #fafafa 100%);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  border: 1px solid rgba(0,0,0,.06);
  position: relative;
  overflow: hidden;
  color: var(--gr-text);
}

/* Effet plaquette - coin plié */
.tree-detail::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 40px;
  height: 40px;
  background: linear-gradient(-135deg, transparent 50%, rgba(0,0,0,.02) 50%, rgba(0,0,0,.04) 100%);
  clip-path: polygon(0% 0%, 100% 100%, 100% 0%);
  pointer-events: none;
}

/* Effet papier au survol */
.tree-detail:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 40px rgba(0,0,0,.18), 0 6px 20px rgba(0,0,0,.10);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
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
  
} 
</style>