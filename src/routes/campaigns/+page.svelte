<script>
	
    import CampaignCard from "../../lib/assets/components/CampaignCard.svelte";

    const campaigns = [
        {id: 1, name:"Amazonie", image: "", description: "Participez à la sauvegarde de l'amazonie" },
        {id: 2, name:"Bresil", image: "", description: "Participez à la sauvegarde du Bresil" },
        {id: 3, name:"Afrique du sud", image: "", description: "Participez à la sauvegarde de l'afrique du sud" },
    ]
    
</script>


<h1>Nos Campagnes</h1>

<div class="grid">
    {#each campaigns as campaign }
    <CampaignCard id ={campaign.id} name={campaign.name} image={campaign.image} description={campaign.description} />
     {/each}
     </div>

<style>
    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
    }
</style>
