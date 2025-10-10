<script>
	
	import { onMount } from 'svelte';
	import CampaignCard from '../lib/assets/components/CampaignCard.svelte';
	import TreeCard from '../lib/assets/components/TreeCard.svelte';
	let currentIndex = 0;
	let campaigns = [];
	let trees = [];

	// Appel API
	async function fetchCampaigns() {
		try {
			const response = await fetch('http://localhost:3000/api/campaigns/landing', {
				method: 'GET',
				headers: { 'Content-Type': 'application/json' }
			});
			if (!response.ok) throw new Error('Erreur API : ' + response.status);
			const data = await response.json();
			campaigns = data.campaigns;
		} catch (err) {
			console.error("Erreur fetchCampaigns :", err);
		}
	};

	async function fetchTrees() {
		try {
			const response = await fetch('http://localhost:3000/api/trees/landing', {
				method: 'GET',
				headers: { 'Content-Type': 'application/json' }
			});
			if (!response.ok) throw new Error('Erreur API : ' + response.status);
			const data = await response.json();
			trees = data.trees;
		} catch (err) {
			console.error("Erreur fetchTrees :", err);
		}
	};
  // lancer au montage du composant
  onMount(() => {
    fetchCampaigns();
    fetchTrees();
	document.title = "GreenRoots - Accueil";
  });
</script>

<section class="presentation-block">
  <div class="presentation-text">
	<img src="/greenroots-logo-noir.webp" alt="" class="logo-presentation"/>
  	<h1> Qui sommes nous ? </h1>
  
    <p> GreenRoots est une association à but non lucratif qui œuvre pour la reforestation et la biodiversité.
		Nous plantons des arbres avec des communes, écoles et entreprises pour restaurer les forêts, protéger les sols et améliorer l’air.
		Chaque geste compte : particuliers, entreprises ou collectivités peuvent soutenir la plantation d’arbres et suivre leur impact.
		Notre vision : un monde plus vert, solidaire et durable 🌍💚.. </p>
      
  </div>
</section>
<section class = "campaign-block">
  <h2>Nos campagnes en cours</h2>
  <div class="card-campaign-container grid-cards">
    {#each campaigns as campaign}
		<CampaignCard
			id = {campaign.id}
			name = {campaign.name}
			description = {campaign.description}
			begin_date= {campaign.begin_date}
			end_date= {campaign.end_date}
			trees= {campaign?.trees}
			image= {campaign.image}
			country={campaign.country}
		/>
    {/each}
  </div>
</section>
<section class="tree-block">
  <h2>Nos Arbres</h2>
  <div class="tree-card-container grid-cards">
    {#each trees as tree}
      <TreeCard tree={tree} />
    {/each}
  </div>
</section>

<style>



	.campaign-block  {
		 margin-top: -30px;
        padding-top: 60px;
	    /*background: linear-gradient(to bottom, rgba(107, 191, 142, 0), rgba(96, 134, 122, 0.85));*/
		background: white;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 5rem;
		margin: 0;
		font-family: 'Inter', sans-serif;
		box-sizing: border-box;
	}
	h1 {
		font-size: 2.5rem;
		background: linear-gradient(90deg, #246e15, #063025);
		-webkit-background-clip: text; /* nécessaire pour Chrome, Safari */
		-webkit-text-fill-color: transparent; /* rend le texte transparent pour laisser apparaître le bg */
		background-clip: text; /* support expérimental sur Firefox */
		color: transparent; /* fallback */
		margin-bottom: 2rem;
	}
	.presentation-text {
		width: 70%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		background: radial-gradient(circle at 20% 20%, rgba(212, 219, 221, 0.596), rgba(112, 150, 145, 0.85), rgba(85, 114, 122, 0.9));
        padding: 2rem;
		border-radius : 20px 0px 30px 0px;
		box-shadow: 1px 1px 10px gray;
		text-align: center;
		margin-top: 5rem;
	}

	.presentation-text img {
		width : 30%;
		margin-bottom: 2rem;
		margin-top: 2rem;
	}

	h2 {
		font-size: 3rem;
		background: linear-gradient(90deg, #246e15, #00533f);
		-webkit-background-clip: text; /* Chrome, Safari need */
		-webkit-text-fill-color: transparent;
		background-clip: text; /* experimental support on Firefox */
		color: transparent; /* fallback */
		margin-bottom: 1rem;
		text-align: center;
	}

	.presentation-text p {
		opacity: 0;
		transform: translateY(50px);
		width: 80%;
		font-size: 1.5rem;
		color: #000000;
		line-height: 1.8;
	
		margin-left: 2rem;
		margin-right: 2rem;
    	animation: fade-in linear both;
		animation-timeline: view();
		animation-range: entry 0% cover 20%;
	}
  
	@keyframes fade-in {
		from {
			opacity: 0;
			transform: translateY(50px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.presentation-block {
	display: flex;
	justify-content: center;
	align-items: center;
	margin-bottom: 5rem;
}
	.card-campaign-container {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
	gap: 0.2rem;
	justify-items: center;
	width: 100%;
	max-width: 1600px;
	
	}

	
	.tree-card-container {
	display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); 
    gap: 1.5rem;
    justify-items: center;
    align-content: start; 
    width: 100%;
    max-width: 1600px;
    margin: 2rem auto;
    padding: 0 1rem 2rem;
    overflow: visible; 
   }

/* TABLETTE */
@media (max-width: 1024px) {
  .presentation-text {
    width: 85%;
    padding: 1.5rem;
  }

  .presentation-text img {
    width: 40%;
  }

  .presentation-text p {
    font-size: 1.2rem;
    width: 90%;
    line-height: 1.6;
  }

  h1 {
    font-size: 2rem;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .presentation-text {
    width: 90%;
    padding: 1.2rem;
    border-radius: 15px;
    margin-top: 2.5rem;
  }

  .presentation-text img {
    width: 60%;
    margin-bottom: 1.2rem;
  }

  .presentation-text p {
    width: 95%;
    font-size: 1rem;
    line-height: 1.5;
    text-align: justify;
    margin: 0.5rem 0;
  }

  h1 {
    font-size: 1.6rem;
    margin-bottom: 1rem;
  }

  h2 {
    font-size: 1.2rem;
    margin-bottom: 1rem;
  }

  .tree-block {
    margin: 1rem;
  }
}

@media (max-width: 1024px) {
  .tree-card-container,
  .grid-cards,
  .card-campaign-container {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.2rem;
  }
}


@media (max-width: 768px) {
  .tree-card-container,
  .grid-cards,
  .card-campaign-container {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 1rem;
    padding: 0 0.5rem;
  }
}


@media (max-width: 460px) {
  .tree-card-container,
  .grid-cards,
  .card-campaign-container {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }
}


</style>
