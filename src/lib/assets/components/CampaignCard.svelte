<script>
  import { campaignProgress } from "../../utils/ProgressCampaign.js";
  import { formatDateToDisplay, formatDateToIso } from "../../utils/DateFormatter.js";

  export let id;
  export let name;
  export let image;
  export let begin_date;
  export let end_date;
  export let trees = [];

  // Ensure dates are in ISO format for metadata
  const beginIso = formatDateToIso(begin_date);
  const endIso = formatDateToIso(end_date);

  // Date in local format for display
  const beginDisplay = formatDateToDisplay(begin_date);
  const endDisplay = formatDateToDisplay(end_date);

  // Progress percentage
  $: progress = campaignProgress(trees);
</script>

<article 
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
    <h3 class="card-title" id={`title-${id}`} itemprop="name">{name}</h3>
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
    <a href={`/campaigns/${id}`} class="btn">Voir détails</a>
  </div>
</article>

<style>
  /* === CAMPAIGN CARD === */
  .campaign-card {
    position: relative;
    overflow: hidden;
    background-color: #fff;
    transition: transform .2s ease, box-shadow .2s ease;
    width: 19vw;
    aspect-ratio: 4 / 3;
    padding-bottom: 0.5rem;
    --overlay-top: clamp(48px, 12%, 80px);
  }
  .campaign-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  }
  .campaign-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transform: scale(1);
    transition: transform .35s ease;
    z-index: 0;
  }
  .campaign-card:hover .campaign-img,
  .campaign-card:focus-within .campaign-img {
    transform: scale(1.02);
  }
  .btn {
    pointer-events: auto;            
    justify-self: start;
    text-decoration: none;
    background: linear-gradient(to right, #2e7d32, #2e7d32a6);
    color: #fff;
    padding: .5rem 1rem;
    border-radius: 15px 0 15px 0;
    border-bottom: 2px solid #000000bb;
    font-weight: bold;
    grid-row: 5;
    align-self: end;
    justify-self: center;
    position: static;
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
    transform: translateY(8px);
    transition: opacity .24s ease, transform .24s ease;

    /* allow hover and let click on .btn */
    pointer-events: none;
    z-index: 1;
  }

  /* dark overlay for readability */
  .overlay::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      linear-gradient(to top, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 45%, rgba(0,0,0,0) 100%);
    opacity: 0;
    transition: opacity .24s ease;
    z-index: -1;
  }
  .campaign-card:hover .overlay,
  .campaign-card:focus-within .overlay {
    opacity: 1;
    transform: translateY(0);
  }
  .campaign-card:hover .overlay::before,
  .campaign-card:focus-within .overlay::before {
    opacity: 1;
  }

  /* Block and text styles in overlay */
  .overlay .card-title,
  .overlay p,
  .overlay .btn {
    color: #fff;
    text-shadow: 0 1px 2px rgba(0,0,0,.35);
  }
  .overlay .card-title {
    font-size: 1.1rem;
    font-weight: 700;
    background: rgba(0,0,0,.25);
    margin: 0;
    padding: 0.5rem 0.75rem;
    position: absolute;
    top: 0;
    left: 0;
    text-align: center;
    width: 100%;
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
</style>