<script>
    export let id;
    export let name;
    export let image;
</script>

<div class="campaign-card">
    <img src={image} alt={name} class="campaign-img" />
    <h2>{name}</h2>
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
</style>