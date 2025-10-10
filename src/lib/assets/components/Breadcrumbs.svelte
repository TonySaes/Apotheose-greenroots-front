<script>
  import { page } from '$app/stores';
  import { onMount } from 'svelte';

  const API_BASE = 'http://localhost:3000/api';
  const ROUTE_NAMES = {
    campaigns: 'Campagnes',
    trees: 'Arbres',
    cart: 'Panier',
    contact: 'Contact',
    auth: 'Authentification',
    signup: 'Inscription',
    login: 'Connexion',
    mycount: 'Mon compte',
    edit: 'Éditer le profil',
    orders: 'Commandes',
    confirm: 'Confirmation',
    legal: 'Mentions légales',
    wishlist: 'Liste d\'envie'
  };

  const nameCache = new Map();

  // build sync from URL (fallback)
  function buildSync(pathname) {
    const segs = pathname.split('/').filter(Boolean);
    const crumbs = [{ name: 'Accueil', path: '/' }];
    let cur = '';
    for (let i = 0; i < segs.length; i++) {
      const seg = segs[i];
      cur += `/${seg}`;
      const parent = segs[i - 1];
      if (parent === 'campaigns') crumbs.push({ name: 'Détail campagne', path: cur });
      else if (parent === 'trees') crumbs.push({ name: 'Détail arbre', path: cur });
      else crumbs.push({ name: ROUTE_NAMES[seg] ?? seg, path: cur });
    }
    return crumbs;
  }

  async function fetchEntityName(collection, idOrSlug) {
    const key = `${collection}/${idOrSlug}`;
    if (nameCache.has(key)) return nameCache.get(key);
    try {
      const res = await fetch(`${API_BASE}/${collection}/${idOrSlug}`);
      const data = res.ok ? await res.json() : null;
      const name = data?.campaign?.name ?? data?.tree?.name ?? data?.name
        ?? (collection === 'campaigns' ? 'Détail campagne' : 'Détail arbre');
      nameCache.set(key, name);
      return name;
    } catch {
      const fallback = collection === 'campaigns' ? 'Détail campagne' : 'Détail arbre';
      nameCache.set(key, fallback);
      return fallback;
    }
  }

  $: pathname = $page.url.pathname;
  $: crumbs = $page.data?.breadcrumbs ?? buildSync(pathname);

  // client upgrade: fetch names for dynamic segments
  $: (async () => {
    if (!crumbs || crumbs.length < 2) return;

    const segs = pathname.split('/').filter(Boolean);
    for (let i = 1; i < segs.length; i++) {
      const parent = segs[i - 1];
      const seg = segs[i];
      if (parent === 'campaigns' || parent === 'trees') {
        const last = crumbs.at(-1);
        if (last && (last.name === 'Détail campagne' || last.name === 'Détail arbre')) {
          const name = await fetchEntityName(parent, seg);
          // met à jour le dernier crumb sans perdre la réactivité
          crumbs = crumbs.map((c, idx) => idx === crumbs.length - 1 ? { ...c, name } : c);
        }
      }
    }
  })();

</script>

{#if crumbs && crumbs.length > 1}
  <nav class="breadcrumbs" aria-label="Fil d’Ariane">
    <ol>
      {#each crumbs as crumb, index}
        <li>
          {#if index < crumbs.length - 1}
            <a href={crumb.path}>{crumb.name}</a>
          {:else}
            <span class="current" aria-current="page">{crumb.name}</span>
          {/if}
        </li>
      {/each}
    </ol>
  </nav>
{/if}

<style>
  .breadcrumbs {
    background-color: #f5f5f5;
    padding: 10px 15px;
    margin: 10px 0;
    border-radius: 4px;
    font-size: 14px;
  }
  .breadcrumbs ol {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin: 0;
    padding: 0;
  }
  .breadcrumbs li {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .breadcrumbs li:not(:last-child)::after {
    content: "/";
    color: #666;
  }
  .breadcrumbs a { color: #246e15; text-decoration: none; }
  .breadcrumbs a:hover { text-decoration: underline; }
  .current { font-weight: 700; color: #333; }
</style>
