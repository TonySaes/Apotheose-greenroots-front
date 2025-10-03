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
    min-height: 90vh; /* ensure footer at bottom */
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-bottom: 5vh; /* to offset fixed footer height */
    margin-bottom: 3vh;
  }
</style>