<script>
    import { campaignProgress } from "../../utils/ProgressCampaign.js"
    export let id;
    export let name;
    export let image;
    export let begin_date;
    export let end_date;
    export let trees = [];

function formatDate(dateString) {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
  }

</script>

<div class="campaign-card" aria-label={`Infos sur ${name}`}>
  <img src={image} alt={name} class="campaign-img" />

  <div class="overlay">
    <h2>{name}</h2>

    <div class="date-container">
      <p>Début: {formatDate(begin_date)}</p>
      <p>Fin: {formatDate(end_date)}</p>
    </div>

    <div class="progress-bar">
      <div class="progress" style="width: {campaignProgress(trees)}%;"></div>
    </div>

    <p class="progress-text">{campaignProgress(trees)}% de l'objectif atteint</p>

    <a href={`/campaigns/${id}`} class="btn">Voir détails</a>
  </div>
</div>

<style>
  .campaign-card {
    position: relative;
    overflow: hidden;                
    background-color: #fff;
    transition: transform .2s ease, box-shadow .2s ease;
    width: 20vw;                     
    aspect-ratio: 4 / 3;         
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

  /* === OVERLAY === */
  .overlay {
    position: absolute;
    inset: 0;
    padding-top: 18rem;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    display: grid;
    grid-template-rows: auto auto 1fr auto auto; 
    gap: 8px;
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

  /* Texte et blocs dans l’overlay */
  .overlay h2,
  .overlay p,
  .overlay .btn {
    color: #fff;
    text-shadow: 0 1px 2px rgba(0,0,0,.35);
  }

  .overlay h2 {
    font-size: 1.1rem;
    font-weight: 700;
    background: rgba(0,0,0,.25);
    max-width: 100%;
    padding: 0.7rem 1rem;
    position: absolute;
    top: 0;
    left: 0;
    text-align: center;
    width: 100%;
  }

  .date-container {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-weight: 600;
  }
  .date-container p {
    background: transparent;
  }

  .progress-bar {
    align-self: end;
    width: 100%;
    height: 14px;
    background: rgba(255,255,255,.35);
    border-radius: 999px;
    overflow: hidden;
    margin-top: 4px;
  }
  .progress {
    height: 100%;
    background: #2e7d32;
    transition: width .4s ease;
  }

  .progress-text {
    font-weight: 700;
    justify-self: center;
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
    justify-self: center;
    align-self: center;
  }

</style>