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

<div class="campaign-card">
    <img src={image} alt={name} class="campaign-img" />
    <h2>{name}</h2>

    <div class="date-container">
      <p>Début: {formatDate(begin_date)}</p>
      <p>Fin: {formatDate(end_date)}</p>
    </div>
    <div class="progress-bar">  
      <div class="progress" style="width: {campaignProgress(trees)}%;"></div>
    </div>
    <p>{campaignProgress(trees)}% de l'objectif atteint</p>
    

    <a href={`/campaigns/${id}`} class="btn">Voir détails</a>
</div>

<style>

  .campaign-card {
    display : flex;
    flex-direction: column;
    justify-content : space-between;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 1rem;
    text-align: center;
    background: #fff;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    width : 100%
  }

  .campaign-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  }

  .campaign-img {
    max-width: 100%;
    height: auto;
    border-radius: 4px;
  }

  .campaign-card h2 {
  display: none;          /* invisible au départ */
  transition: opacity 0.3s ease; 
  position: absolute;
  top: 0;
  left: 0;
  background: #9d9d9d62;
  color: white; 
  padding: 5px 10px;
  width: 100%;
  border-radius: 5px;
  pointer-events: none;
  text-shadow: 2px 2px 4px rgba(0, 83, 25, 0.336);
  }


  .campaign-card:hover h2 {
    display: block;          /* devient visible au hover */
  }

  

  .btn {
    display: none;
    text-decoration: none;
    color: white;
    background: white;
    padding: 0.5rem 1rem;
    border-radius: 15px 0 15px 0;
    border-bottom: 2px solid #000000bb;
    font-weight: bold;
  }
  p{ 
    display :none;
    margin: 1rem 0;
    font-weight: bold;
    background: #9d9d9d62;
  color: white; 
  text-shadow: 2px 2px 4px rgba(0, 83, 25, 0.336);
  }

  .campaign-card:hover p {
    display: block;
  }

  .campaign-card:hover .btn {
    display:block;
    background: linear-gradient(to right, #2e7d32, #2e7d32a6)
  }
  .date-container {
    display: flex;
    justify-content: space-between;
  }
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