<script>
  import { onMount } from 'svelte';
  let currentIndex = 0;
  let campaigns = [];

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

      campaigns = await response.json();
      console.log("Campagnes reçues :", campaigns);
    } catch (err) {
      console.error("Erreur fetchCampaigns :", err);
    }
  }

  // lancer au montage du composant
  onMount(() => {
    fetchCampaigns();
  });
</script>

<header>
<div class="carousel">
  <button class="btn" on:click={prev}>&#10096;</button>
  <button class="btn" on:click={next}>&#10097;</button>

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
<h1> GreenRoots, c'est quoi ?</h1>
 <div class="presentation-text">
    <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum </p>

    <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum </p>

    <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum </p>
</div>

 </main>
  
<section>
  <h1>Nos campagnes en cours</h1>

  <ul>
    {#each campaigns as campaign}
      <li class="promotion-campaign">
        <p class="promotion-country">{campaign.country.name}</p>
        <img src="" alt={campaign.name} />
        <div class="bottom-text-objectif">
          <p>Objectif</p>
          <p>{campaign.description}</p>
          <p>barre de progression à intégrer</p>
        </div>
      </li>
    {/each}
  </ul>
</section>

<style>
.carousel {
    height: 70vh;
    width: 100vw;
    position: relative;
  }

  .carousel button {
    position: absolute;
    background: none;
    border: none;
    font-size: 2.6rem;
    z-index: 2;
    cursor: pointer;
    color: rgb(243, 241, 241);
    transform: translateY(-50%);
    top: 50%;
  }

  .carousel .prev {
    width: 100%;
    opacity: 0;
    transition: 0.4s ease-in-out;
  }

  .slide.active {
    opacity: 1;
  }

  .slide img {
    left: 5px;
    width: 100%;
    opacity: 0;
    transition: 0.4s ease-in-out;
  }

  .slide.active {
    opacity: 1;
  }

  .slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .carousel .next {
    right: 5px;
  }

  .slide {
    position: absolute;
    height: 100%;
    display: block;
    height: 100%;
    width: 100%;
    object-fit: cover;
  }

  .slide-text {
    position: absolute;
    bottom: 50px;
    left: 50px;
    color: white;
    font-size: 1.8rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
  }
</style>
        












