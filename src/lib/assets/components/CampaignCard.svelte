<script>
  import { campaignProgress } from "../../utils/ProgressCampaign.js";
  import { formatDateToDisplay, formatDateToIso } from "../../utils/DateFormatter.js";

  export let id;
  export let name;
  export let image;
  export let begin_date;
  export let end_date;
  export let trees = [];
  export let country;

  // Ensure dates are in ISO format for metadata
  const beginIso = formatDateToIso(begin_date);
  const endIso = formatDateToIso(end_date);

  // Date in local format for display
  const beginDisplay = formatDateToDisplay(begin_date);
  const endDisplay = formatDateToDisplay(end_date);

  // Progress percentage
  $: progress = campaignProgress(trees);
</script>

<a
  href={`/campaigns/${id}`}
  class="campaign-card" 
  aria-labelledby={`title-${id}`} 
  itemscope 
  itemtype="http://schema.org/Event"
>
  <!-- Metadata of the event -->
  <meta itemprop="name" content={name}>
  <meta itemprop="image" content={image}>
  <meta itemprop="startDate" content={begin_date}>
  <meta itemprop="endDate" content={end_date}>
  <meta itemprop="url" content={`/campaigns/${id}`}>
  <meta itemprop="country" content={country}>


<h3 class="card-title">{country?.name}</h3>
  <img 
    src={image} 
    alt={`Campagne ${name}`} 
    class="campaign-img" 
    loading="lazy"
    decoding="async"
    fetchpriority="low"
    itemprop="image"
  />
  
  <div class="overlay">
     
    <div class="date-container">
      <p class="date">
        Début: 
        <time datetime={beginIso}></time>{beginDisplay}</p>
      <p class="date">
        Fin: 
        <time datetime={endIso}></time>{endDisplay}</p>
    </div>
    <div class="progress-bar" role="progressbar" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100" aria-label="Progression de la campagne">
      <div class="progress" style="width: {progress}%;"></div>
    </div>
    <p class="progress-text">{progress}% de l'objectif atteint</p>
     <button 
      class="btn"
      on:click|stopPropagation={() => (window.location.href = `/campaigns/${id}`)}
    >
      Voir détails
    </button>
  </div>
</a>

<style>
  /* === CAMPAIGN CARD === */
  .campaign-card {
   position: relative;
  overflow: hidden;
  background: #888080e1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform .25s ease, box-shadow .25s ease;
  width: 100%;
  aspect-ratio: 3 / 4;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  display: block;
  position: relative;
  cursor: pointer;
  margin : 0.1rem;
}
  
  .campaign-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 22px rgba(0,0,0,0.15);
  }
  .campaign-img {
    width: 100%;
    height: 100%; 
  object-fit: cover;
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
  transition: transform 0.35s ease;
  }
  .campaign-card:hover .campaign-img,
  .campaign-card:focus-within .campaign-img {
    transform: scale(1.03);
  }
  .btn {
    pointer-events: auto;            
    justify-self: start;
    text-decoration: none;
    background: linear-gradient(to right, #5c975f, #2e7d32a6);
    color: #fff;
    padding: .5rem 1rem;
    border-radius: 15px 0 15px 0;
    border-bottom: 2px solid #000000bb;
    font-weight: bold;
    grid-row: 5;
    align-self: end;
    justify-self: center;
    position: static;
    cursor: pointer;
  }

  /* === OVERLAY === */
  .overlay {
    position: absolute;
    inset: 0;
    padding: 0.5rem;
    padding-top: var(--overlay-top);
    display: grid;
    grid-template-rows: 1fr auto auto  auto auto;
    gap: 0.5rem;
    opacity: 0;
    transition: opacity .24s ease, transform .24s ease;
    background: linear-gradient( #ffffff00, gray);
    
   
    pointer-events: none;
    z-index: 1;
  }

  .campaign-card:hover .overlay {
    opacity: 1;
    transform: translateY(0);
  }

  /* Block and text styles in overlay */
  .overlay p,
  .overlay .btn {
    color: #fff;
    text-shadow: 0 1px 2px rgba(0,0,0,.35); 
  }

  .card-title {
  text-align: center;
  font-size: 1.6rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 0.6rem 0;
  margin: 0;
  background-color: #00533f;
  border-bottom: 2px solid #00000000;
  }

  .date-container {
    display: flex;
    justify-content: space-between;
    gap: 0.5rem;
    font-weight: 600;
    grid-row: 2;
    align-self: end;
  }
  .date-container .date {
    background: transparent;
  }

  /* === Progress Bar Styles === */
  .progress-bar {
    align-self: end;
    width: 100%;
    height: 14px;
    background: rgba(255,255,255,.35);
    border-radius: 999px;
    overflow: hidden;
    margin-top: 4px;
    grid-row: 3;
  }
  .progress {
    height: 100%;
    background: #2e7d32;
    transition: width .4s ease;
  }
  .progress-text {
    font-weight: 700;
    justify-self: center;
    grid-row: 4;
  }

@media (max-width: 480px) {

:global(.campaign-catalog-container) {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap:1.5rem;
}
}

</style>