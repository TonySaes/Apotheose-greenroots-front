<script>
  import TreeCard from "../../lib/assets/components/TreeCard.svelte";

  const trees = [
    { id: 1, name: "Chêne", price: 10, image: "" },
    { id: 2, name: "Baobab", price: 25, image: "" },
    { id: 3, name: "Manguier", price: 15, image: "" },
    { id: 4, name: "Manguier", price: 15, image: "" },
    
  ];
</script>

<h1>Nos Arbres</h1>

<div class="grid">
  {#each trees as tree}
    <TreeCard 
      id={tree.id}
      name={tree.name}
      price={tree.price}
      image={tree.image}
    />
  {/each}
</div>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1rem;
    margin-top: 2rem;
  }
</style>