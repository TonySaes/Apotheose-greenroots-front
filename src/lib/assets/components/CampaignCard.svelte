<script>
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

  h2 {
    font-size: 1.2rem;
    margin: 0.5rem 0;
  }

  

  .btn {
    display: inline-block;
    text-decoration: none;
    color: white;
    background: #2e7d32;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-weight: bold;
  }

  .btn:hover {
    background: #1b5e20;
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