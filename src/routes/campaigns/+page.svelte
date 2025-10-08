<script>
  import { onMount } from "svelte";
  import CampaignCard from "$lib/assets/components/CampaignCard.svelte";

  let campaigns = [];

  async function fetchCampaigns() {
    try {
        const response = await fetch('http://localhost:3000/api/campaigns', {
            method: 'GET',
            headers: {"Content-Type":"application/json"}
        });
        if (!response.ok) throw new Error ("Erreur API :" + response.message );

        const data= await response.json();
        campaigns = data.campaigns
    } catch (error) {
        console.error( "Erreur fetchCampaigns :", error)
    }
   };

   onMount (()=> {
    fetchCampaigns()
    document.title = "Nos Campagnes";
   });
</script>

<h1 class="campaign-catalog-title">Nos Campagnes</h1>
<div class="campaign-catalog-container">
    {#each campaigns as campaign }
    <CampaignCard 
        id ={campaign.id} 
        name={campaign.name} 
        image={campaign.image} 
        description={campaign.description}
        begin_date={campaign.begin_date}
        end_date={campaign.end_date} 
        trees={campaign?.trees}
        country={campaign.country}
    />
     {/each}
</div>

<style>
    .campaign-catalog-container {
        width: 100%;
        display: grid;
        gap: 1.2rem;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        margin: 2rem 0;
        padding: 0 2rem;
    }
    /* Override in catalog */
    :global(.campaign-catalog-container .campaign-card) {
        max-width: none;
        width: 100%;
    }
    .campaign-catalog-title {
        font-size: 2.5rem;
        background: linear-gradient(90deg, #246e15, #000000);
        -webkit-background-clip: text; /* Chrome, Safari */
        -webkit-text-fill-color: transparent; /* Chrome, Safari */
        background-clip: text; /* Firefox */
        color: transparent; /* Firefox */
        margin: 15vh 0 3rem 0;
        text-align: center;
    }

    /* Responsive adjustments */
    @media (max-width: 480px) {
      .campaign-catalog-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          padding: 0 1rem;
        }
        :global(.campaign-catalog-container .campaign-card) {
          width: 90%;
          max-width: 400px;
          aspect-ratio: 3 / 4;
        }
    }
</style>