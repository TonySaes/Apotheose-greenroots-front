<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Lora:wght@400;700&family=Oswald:wght@200;400;700&display=swap" rel="stylesheet">
</svelte:head>

<script>
  import "../app.css"; 
  import Navbar from "$lib/assets/components/Navbar.svelte";
  import Footer from "$lib/assets/components/Footer.svelte";
</script>



<Navbar />

<main>
  <slot /> 
</main>

<Footer />

<style>
  main {
    padding: 2rem;
    padding-bottom: 80vh; /*Espace pour le footer fixe*/
    
  }
</style>