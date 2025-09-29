<script>
  import "../app.css"; 
  import Navbar from "$lib/assets/components/Navbar.svelte";
  import Footer from "$lib/assets/components/Footer.svelte";
</script>

<svelte:head>
  <link rel="icon" href="/favicon.png" />
</svelte:head>

<Navbar />

<main>
  <slot /> 
</main>

<Footer />

<style>
  main {
    padding: 2rem;
    min-height: 80vh;
  }
</style>