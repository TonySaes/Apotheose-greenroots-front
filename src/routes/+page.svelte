<script>
  import { onMount } from 'svelte';
  import CampaignCard from '../lib/assets/components/CampaignCard.svelte';
  import TreeCard from '../lib/assets/components/TreeCard.svelte';
  let currentIndex = 0;
  let campaigns = [];
  let trees = [];

  const slides = [
    { src: "/img-trees/carousel1.webp", text: ["Petits gestes", "Grandes forêts"] },
    { src: "/img-trees/carousel2.webp", text: ["Un arbre aujourd'hui", "Des forêts demain"] },
    { src: "/img-trees/carousel3.webp", text: ["Planter un arbre", "C'est écrire une histoire"] }
  ];

  function next() {
    currentIndex = (currentIndex + 1) % slides.length;
  }

  function prev() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  }

  // Appel API
  async function fetchCampaigns() {
    try {
      const response = await fetch('http://localhost:3000/api/campaigns/landing', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error("Erreur API : " + response.status);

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
      if (!response.ok) throw new Error("Erreur API : " + response.status);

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
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
        Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum 
      </p>
      <p> 
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
        Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum 
      </p>
      <p> 
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
        Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum 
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
    <TreeCard
    id= {tree.id}
    name = {tree.name}
    price = {tree.price}
    stock = {tree.stock}
    quantity = {tree.quantity}
    image = {tree.image}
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
  left : 0;
  position: relative;
  z-index: 1;
  margin-bottom : 4rem;
}
.carousel button {
  position: absolute;
  background: none;
  border: none;
  outline: none;
  font-size: 2.6rem;
  z-index: 2;
  cursor: pointer;
  color: rgb(243, 241, 241);
  transform: translateY(-50%);
  top: 50%;
}
.prev {
  left: 5px;
}
.next {
  right: 5px;
}

.slide {
  position: absolute;
  height: 100%;
  width: 100%;
  opacity: 0;
  transition: 0.4s ease-in-out;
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
  font-weight : bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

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

.presentation-text {
    display : flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    
}

.presentation-text p {
    width : 30%;
    font-size: 1.2rem;
    color: #000000;
    line-height: 1.8;
    margin-left: 2rem;
    margin-right: 2rem;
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
    display : flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-bottom: 5rem;
  }

  .card-container {
    margin-top : 2rem;
    height: 40vh;
    width : 100%;
    display: flex; 
    flex-direction: row;
    align-items: stretch;
    flex-wrap: wrap;
  }
</style>
        












