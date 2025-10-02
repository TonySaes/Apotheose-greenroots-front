<script>
	import { onMount } from 'svelte';
	import CampaignCard from '../lib/assets/components/CampaignCard.svelte';
	import TreeCard from '../lib/assets/components/TreeCard.svelte';
	let currentIndex = 0;
	let campaigns = [];
	let trees = [];

	const slides = [
		{ src: '/img-trees/carousel1.webp', text: ['Petits gestes', 'Grandes forêts'] },
		{ src: '/img-trees/carousel2.webp', text: ["Un arbre aujourd'hui", 'Des forêts demain'] },
		{ src: '/img-trees/carousel3.webp', text: ['Planter un arbre', "C'est écrire une histoire"] }
	];

	function next() {
		currentIndex = (currentIndex + 1) % slides.length;
	}

	function prev() {
		currentIndex = (currentIndex - 1 + slides.length) % slides.length;
	}

	// Changement automatique toutes les 5 secondes
	setInterval(() => {
		next();
	}, 5000);

	// Appel API
	async function fetchCampaigns() {
		try {
			const response = await fetch('http://localhost:3000/api/campaigns/landing', {
				method: 'GET',
				headers: { 'Content-Type': 'application/json' }
			});
			if (!response.ok) throw new Error('Erreur API : ' + response.status);

			const data = await response.json();
			console.log('Campagnes reçues :', data);
			campaigns = data.campaigns;
		} catch (err) {
			console.error('Erreur fetchCampaigns :', err);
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
			console.log('Arbres reçues :', data);
			trees = data.trees;
		} catch (err) {
			console.error('Erreur fetchTrees :', err);
		}
	}
	// lancer au montage du composant
	onMount(() => {
		fetchCampaigns();
		fetchTrees();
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

<main>
	<h1>GreenRoots, c'est quoi ?</h1>
	<div class="presentation-text">
		<p>
			Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.
			Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis
			sagittis ipsum
		</p>

		<p>
			Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.
			Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis
			sagittis ipsum
		</p>

		<p>
			Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.
			Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis
			sagittis ipsum
		</p>
	</div>
</main>

<section>
	<h2>Nos campagnes en cours</h2>

	<div class="campaign-container">
		{#each campaigns as campaign}
			<CampaignCard
				id={campaign.id}
				name={campaign.name}
				description={campaign.description}
				begin_date={campaign.begin_date}
				end_date={campaign.end_date}
				trees={campaign?.trees}
			/>
		{/each}
	</div>
</section>
<section>
	<h2>Nos Arbres</h2>
	<div class="campaign-container">
		{#each trees as tree}
			<TreeCard
				id={tree.id}
				name={tree.name}
				price={tree.price}
				stock={tree.stock}
				quantity={tree.quantity}
			/>
		{/each}
	</div>
</section>

<style>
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
		bottom: 100px;
		left: 100px;
		color: white;
		font-size: 2rem;
		font-weight: bold;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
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

	main {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding-bottom: 10vh;
	}

	.presentation-text {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
	}

	.presentation-text p {
    opacity: 0;
  transform: translateY(50px);
		width: 30%;
		font-size: 1.2rem;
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

	.slide-text {
		position: absolute;
		bottom: 50px;
		left: 50px;
		color: white;
		font-size: 1.8rem;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
	}

	section {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding-bottom: 10vh;
	}

	.campaign-container {
		height: 50vh;
		width: 100vw;
		display: flex;
		flex-direction: row;
	}
</style>
