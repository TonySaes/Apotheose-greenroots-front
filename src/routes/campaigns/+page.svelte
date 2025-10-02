<script>
    import { onMount } from "svelte";
    import CampaignCard from "../../lib/assets/components/CampaignCard.svelte";
    let campaigns = [];
   
   async function fetchCampaigns() {
    try {
        const response = await fetch('http://localhost:3000/api/campaigns', {
            method: 'GET',
            headers: {"Content-Type":"application/json"}
        });
        if (!response.ok) throw new Error ("Erreur API :" + response.status );

        const data= await response.json();
        campaigns = data.campaigns
    } catch (err) {
        console.error( "Erreur fetchCampaigns :", err)
    }
   }
   onMount (()=> {
    fetchCampaigns()
   });
</script>


<h1>Nos Campagnes</h1>

<div class="grid">
    {#each campaigns as campaign }
    <CampaignCard 
        id ={campaign.id} 
        name={campaign.name} 
        image={campaign.image} 
        description={campaign.description}
        begin_date={campaign.begin_date}
        end_date={campaign.end_date} 
        trees={campaign?.trees}
    />
     {/each}
     </div>

<style>
    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
    }
</style>
