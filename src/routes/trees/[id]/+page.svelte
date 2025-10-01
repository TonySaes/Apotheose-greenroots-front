<script>
  export let params;

  const trees = [
    { id: "1", name: "Chêne", price: 10, image: "", description: "Un grand arbre solide." },
    { id: "2", name: "Baobab", price: 25, image: "", description: "Symbole d’Afrique." },
    { id: "3", name: "Manguier", price: 15, image: "", description: "Produit des mangues délicieuses." },
    { id: "4", name: "baobab", price: 15, image: "", description: "Produit des mangues délicieuses." },
    
  ];

  const tree = trees.find((t) => t.id === params.id);
</script>

{#if tree}
  <h1>{tree.name}</h1>
  <img src={tree.image} alt={tree.name} width="400" />
  <p>{tree.description}</p>
  <p><strong>{tree.price} €</strong></p>
{:else}
  <p>Arbre introuvable 🚫</p>
{/if}