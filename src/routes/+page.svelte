<script>
<<<<<<< HEAD
	import { onMount } from 'svelte';
	import CampaignCard from '../lib/assets/components/CampaignCard.svelte';
	import TreeCard from '../lib/assets/components/TreeCard.svelte';
	let currentIndex = 0;
	let campaigns = [];
	let trees = [];
=======
  
  import { onMount } from 'svelte';
  import CampaignCard from '../lib/assets/components/CampaignCard.svelte';
  import TreeCard from '../lib/assets/components/TreeCard.svelte';
  let currentIndex = 0;
  let campaigns = [];
  let trees = [];
>>>>>>> 635941eb068493e9c5e22a0fa58051926b3282c9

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

<<<<<<< HEAD
	// Appel API
	async function fetchCampaigns() {
		try {
			const response = await fetch('http://localhost:3000/api/campaigns/landing', {
				method: 'GET',
				headers: { 'Content-Type': 'application/json' }
			});
			if (!response.ok) throw new Error('Erreur API : ' + response.status);
=======
      const data = await response.json();
      campaigns = data.campaigns
    } catch (err) {
      console.error("Erreur fetchCampaigns :", err);
    }
  }
>>>>>>> 635941eb068493e9c5e22a0fa58051926b3282c9

			const data = await response.json();
			console.log('Campagnes reçues :', data);
			campaigns = data.campaigns;
		} catch (err) {
			console.error('Erreur fetchCampaigns :', err);
		}
	}

<<<<<<< HEAD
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
=======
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
    // test automatisation carousel
    const interval = setInterval(next, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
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


<h1> GreenRoots, c'est quoi ?</h1>
<section>
  <div class="presentation-text">
      <p> 
        GreenRoots est une association à but non lucratif dédiée à la reforestation et à la protection de la biodiversité.
        Notre mission est simple : planter des arbres et encourager chacun à devenir acteur de la transition écologique. 
      </p>
      <p> 
        Concrètement, nous organisons des campagnes de plantation en partenariat avec des communes, des écoles et des entreprises, 
        afin de restaurer les forêts, protéger les sols et améliorer la qualité de l’air.
        Avec GreenRoots, chaque contribution compte : que vous soyez particulier, entreprise ou collectivité, 
        vous pouvez soutenir la plantation d’arbres en ligne et suivre l’impact réel de votre engagement.
      </p>
      <p> 
        Notre vision : un monde plus vert, plus juste et plus durable, où la solidarité et la nature vont de pair 🌍💚. 
      </p>
  </div>
</section>
<section>
  <h2>Nos campagnes en cours</h2>
  <div class="card-container">
    {#each campaigns as campaign}
    <CampaignCard
    id = {campaign.id}
    name = {campaign.name}
    description = {campaign.description}
    begin_date= {campaign.begin_date}
    end_date= {campaign.end_date}
    trees= {campaign?.trees}
    image= {campaign.image}
    />
    {/each}
  </div>
</section>
<section>
  <h2>Nos Arbres</h2>
  <div class="card-container">
    {#each trees as tree}
      <TreeCard tree={tree} />
    {/each}
  </div>
>>>>>>> 635941eb068493e9c5e22a0fa58051926b3282c9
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

<<<<<<< HEAD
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
=======
h1 {
  font-size: 2.5rem;
  background: linear-gradient(90deg, #246e15, #000000);
  -webkit-background-clip: text; /* Chrome, Safari need */
  -webkit-text-fill-color: transparent; /* make text transparent for background */
  background-clip: text; /* experimental support on Firefox */
  color: transparent; /* fallback */
  margin-bottom: 2rem;
  text-align: center;
} 

h2 {
  font-size: 1.5rem;
  background: linear-gradient(90deg, #246e15, #000000);
  -webkit-background-clip: text; /* Chrome, Safari need */
  -webkit-text-fill-color: transparent; /* make text transparent for background */
  background-clip: text; /* experimental support on Firefox */
  color: transparent; /* fallback */
  margin-bottom: 1rem;
  text-align: center;
}
>>>>>>> 635941eb068493e9c5e22a0fa58051926b3282c9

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
<<<<<<< HEAD
  to {
    opacity: 1;
    transform: translateY(0);
=======

  section {
    display : flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-bottom: 5rem;
>>>>>>> 635941eb068493e9c5e22a0fa58051926b3282c9
  }
}

<<<<<<< HEAD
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
=======
  .card-container {
    margin-top : 2rem;
    height: 40vh;
    width : 100%;
    display: flex; 
    flex-direction: row;
    align-items: stretch;
    flex-wrap: wrap;
  }
>>>>>>> 635941eb068493e9c5e22a0fa58051926b3282c9
</style>
