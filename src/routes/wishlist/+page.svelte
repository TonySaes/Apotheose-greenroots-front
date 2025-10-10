<script>
  import { onMount } from "svelte";
  import { fade } from "svelte/transition";
  import { isAuthenticated } from "$lib/stores/auth.js";
  import { wishlist, wishlistList } from "$lib/stores/wishlist.js";
  import TreeCard from "$lib/assets/components/TreeCard.svelte";

  let mounted = false;
  let loading = true;
  let error = "";
  let byId = new Map();

  function toTreeArray(data) {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (Array.isArray(data.trees)) return data.trees;
    if (Array.isArray(data.data)) return data.data;
    if (Array.isArray(data.rows)) return data.rows;
    if (data.id && (data.name || data.title)) return [data]; // objet unique
    return [];
  }
  async function loadTrees(idsToLoad) {
    try {
      if (!idsToLoad || idsToLoad.length === 0) return;
      const token = localStorage.getItem("token");
      const headers = $isAuthenticated && token ? { Authorization: `Bearer ${token}` } : {};
      const idsParam = idsToLoad.join(",");
      let res = await fetch(`http://localhost:3000/api/trees?ids=${idsParam}`, { headers });

      if (res.ok) {
        const text = await res.text();
        let data = null; try { data = text ? JSON.parse(text) : null; } catch {}
        const arr = toTreeArray(data);

        if (!arr.length && data) {
          console.warn("Réponse batch inattendue pour /api/trees?ids=", idsParam, data);
        }

        for (const t of arr) byId.set(t.id, t);
      } else {
        // Fallback
        const results = await Promise.all(idsToLoad.map(async (id) => {
          const r = await fetch(`http://localhost:3000/api/trees/${id}`, { headers });
          if (!r.ok) throw new Error(`GET /api/trees/${id} -> ${r.status}`);
          const text = await r.text();
          let data = null; try { data = text ? JSON.parse(text) : null; } catch {}
          const arr = toTreeArray(data);
          return arr.length ? arr[0] : null;
        }));

        for (const t of results.filter(Boolean)) byId.set(t.id, t);
      }
    } catch (e) {
      console.error(e);
      error = e?.message || "Erreur de chargement des arbres";
    }
  }

  onMount(async () => {
    mounted = true;
    if ($isAuthenticated) {
      try { await wishlist.hydrateFromApi(); } catch {}
    }
    loading = false;
  });

  // Reactive data
  $: ids = $wishlistList;
  $: if (mounted && ids?.length) {
    const missing = ids.filter((id) => !byId.has(id));
    if (missing.length) loadTrees(missing);
  }

  $: visibleTrees = ids.map((id) => byId.get(id)).filter(Boolean);
</script>

{#if !$isAuthenticated}
  <section class="guard">
    <h1>Ma liste d’envies</h1>
    <p>Connectez-vous pour voir votre liste d’envies complète.</p>
    <a href="/auth/signup" class="btn">Créer un compte</a>
  </section>
{:else}
  <section class="wishlist">
    <h1>Ma liste d’envies</h1>
    {#if error}<p class="error">{error}</p>{/if}
    {#if loading}
      <p>Chargement…</p>
    {:else if ids.length === 0}
      <p>Votre liste d’envies est vide.</p>
    {:else}
      <div class="grid">
        {#each visibleTrees as tree (tree.id)}
          <div out:fade={{ duration: 180 }}>
            <TreeCard {tree} />
          </div>
        {/each}
      </div>
    {/if}
  </section>
{/if}
