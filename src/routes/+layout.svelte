<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Lora:wght@400;700&family=Oswald:wght@200;400;700&display=swap" rel="stylesheet">
</svelte:head>

<script>
  import { page } from '$app/stores';
  import "../app.css"; 
  import Navbar from "$lib/assets/components/Navbar.svelte";
  import Footer from "$lib/assets/components/Footer.svelte";
  import Carousel from "$lib/assets/components/Carousel.svelte";
  import Breadcrumbs from "$lib/assets/components/Breadcrumbs.svelte"; 


  const slidesHome = [
    { src: '/img-trees/carousel1.webp', text: ["Petits gestes", "Grandes Forêts"] },
    { src: '/img-trees/carousel2.webp', text: ["Un arbre aujourd'hui", "Des forêts demain"] },
    { src: '/img-trees/carousel3.webp', text: ["Planter un arbre", "C'est écrire une histoire"] }
  ];
  const slidesSmall = [
    { src: '/img-trees/carousel1.webp' },
    { src: '/img-trees/carousel2.webp' },
    { src: '/img-trees/carousel3.webp' }
  ];

</script>

<Navbar />

{#if $page.url.pathname === '/'}
  <Carousel slides={slidesHome} variant="home" />
{:else}
  <Carousel slides={slidesSmall} variant="page" />
{/if}

{#if $page.url.pathname !== '/'}
  <Breadcrumbs />
{/if}
<main>
  <slot /> 
</main>

<Footer />

<style>
  main {
    min-height: 90vh; /* ensure footer at bottom */
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-bottom: 5vh; /* to offset fixed footer height */
    margin-bottom: 3vh;
  }
</style>