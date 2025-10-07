<script>
	import { onMount } from 'svelte';
	import CampaignCard from '../lib/assets/components/CampaignCard.svelte';
	import TreeCard from '../lib/assets/components/TreeCard.svelte';
	let currentIndex = 0;
	let campaigns = [];
	let trees = [];

	const slides = [
		{ src: '/img-trees/carousel1.webp', text: ["Petits gestes" , 'Grandes Forêts'] },
		{ src: '/img-trees/carousel2.webp', text: ["Un arbre aujourd'hui", 'Des forêts demain'] },
		{ src: '/img-trees/carousel3.webp', text: ['Planter un arbre', "C'est écrire une histoire"] }
	];

	function next() {
		currentIndex = (currentIndex + 1) % slides.length;
	}

	function prev() {
		currentIndex = (currentIndex - 1 + slides.length) % slides.length;
	}

	// Changement automatique toutes les 15 secondes
	setInterval(() => {
		next();
	}, 15000);

	// Appel API
	async function fetchCampaigns() {
		try {
			const response = await fetch('http://localhost:3000/api/campaigns/landing', {
				method: 'GET',
				headers: { 'Content-Type': 'application/json' }
			});
			if (!response.ok) throw new Error('Erreur API : ' + response.status);
      const data = await response.json();
      campaigns = data.campaigns
    } catch (err) {
      console.error("Erreur fetchCampaigns :", err);
    }
	}

	async function fetchTrees() {
		try {
			const response = await fetch('http://localhost:3000/api/trees/landing', {
				method: 'GET',
				headers: { 'Content-Type': 'application/json' }
			});
			if (!response.ok) throw new Error('Erreur API : ' + response.status);
      const data = await response.json();
      trees = data.trees
    } catch (err) {
      console.error("Erreur fetchTrees :", err);
    }
  }
  // lancer au montage du composant
  onMount(() => {
    fetchCampaigns();
    fetchTrees();
	document.title = "GreenRoots - Accueil";
  });
</script>

<header>
<div class="carousel">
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



<section>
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
  <div class="card-campaign-container">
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
<section>
  <h2>Nos Arbres</h2>
  <div class="tree-card-container">
    {#each trees as tree}
      <TreeCard tree={tree} />
    {/each}
  </div>
</section>

<style>
.campaign-block  {
	background: white;
	padding : 3rem;
	
}

	* {
		margin: 0;
		padding: 0;
		font-family: 'Inter', sans-serif;
		box-sizing: border-box;
	}
	.carousel {
		height: 80vh;
		width: 100vw;
		left: 0;
		position: relative;
		z-index: 1;
		margin-bottom: 4rem;
	}

	.slide {
		position: absolute;
		height: 100%;
		width: 100%;
		opacity: 0;
		transition: 0.7s ease-in-out;
	}

	.slide.active {
		opacity: 1;
	}
	.slide img {
		display: block;
		height: 100%;
		width: 100%;
		object-fit: cover;
	}

	.slide-text {
		position: absolute;
		width : 36vw;
		color: white;
		font-size: 2rem;
		font-weight: bold;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);	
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
		background: white;
		padding: 2rem;
		border-radius : 20px 0px 30px 0px;
		box-shadow: 1px 1px 10px gray;
		text-align: center;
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

	section {
		display : flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		margin-bottom: 5rem;
	}

	.slide-text {
		position: absolute;
		bottom: 50px;
		left: 50px;
		color: white;
		font-size: 1.8rem;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
	}

	.card-campaign-container {
		margin-top : 2rem;
		height: 40vh;
		width : 100%;
		display: flex; 
		flex-direction: row;
		align-items: stretch;
		
	}

	.tree-card-container {
	
 		 display: grid;
 		grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
	    gap: 2.5rem; /* espace entre les cartes */
  	 	justify-items: center;
  		width: 100%;
	 	 max-width: 1800px; /* limite la largeur totale pour plus d’équilibre */
  		margin: 2rem auto 2rem auto; /* centre le bloc dans la page */
  		padding: 0 1rem;
	}

	/* Responsive : Mobile jusqu’à 425px */
	@media (max-width: 425px) {
		.carousel {
			height: 60vh;
			width: 100vw;
		}
		.presentation-text {
			flex-direction: column;
		}
		.presentation-text p {
			width: 80%;
			margin-bottom: 1.5rem;
			font-size: 1rem;
			text-align: justify;
		}
		.slide-text {
			font-size: 1.2rem;
			bottom: 20%;
			left: 20px;
		}
		h1 {
			font-size: 1.8rem;
			margin-left: 1rem;
			margin-right: 1rem;
			margin-bottom: 1.5rem;
			text-align: center;
		}
		h2 {
			font-size: 1.2rem;
			margin-left: 1rem;
			margin-right: 1rem;
			margin-bottom: 1rem;
			text-align: center;
		}
		.card-campaign-container {
			height: auto;
			flex-direction: column;
			align-items: center;
		}
	}

</style>
