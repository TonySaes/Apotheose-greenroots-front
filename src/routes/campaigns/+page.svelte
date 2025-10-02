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

<header>
<div class="carousel">
  <button class="prev" on:click={prev}>&#10096;</button>
  <button class="next" on:click={next}>&#10097;</button>

  {#each slides as slide, index}
    <div class="slide" class:active={index === currentIndex}>
      <img src={slide.src} alt={slide.text[0]} />
      <div class="slide-text">
        {#each slide.text as line}
          <p>{line}</p>
        {/each}


      </div>
    </div>
  {/each}
</div>
</header>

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

    h1 {
		font-size: 2.5rem;
		background: linear-gradient(90deg, #246e15, #000000);
		-webkit-background-clip: text; /* nécessaire pour Chrome, Safari */
		-webkit-text-fill-color: transparent; /* rend le texte transparent pour laisser apparaître le bg */
		background-clip: text; /* support expérimental sur Firefox */
		color: transparent; /* fallback */
		margin-bottom: 2rem;
	}
</style>
