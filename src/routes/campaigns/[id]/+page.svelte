<script>
  import { page } from '$app/stores';

 
  $: campaignId = $page.params.id;


  const campaigns = [
    {
      id: "1",
      name: "Reboiser l'Amazonie",
      description: "Aidez-nous à planter 10 000 arbres en Amazonie.",
      image: ""
    },
    {
      id: "2",
      name: "Bresil",
      description: "Planter 500 bananier",
      image: ""
    },
    {
      id: "3",
      name: "Afrique du sud",
      description: "Planter 500 bananier",
      image: ""
    }
    
  ];

  
  $: campaign = campaigns.find(c => c.id === campaignId);
</script>

{#if campaign}
  <h1>{campaign.name}</h1>
  <img src={campaign.image} alt={campaign.name} width="400" />
  <p>{campaign.description}</p>
{:else}
  <p>Campagne introuvable 🚫</p>
{/if}