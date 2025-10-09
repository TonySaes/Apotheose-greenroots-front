<script>
  import { page } from '$app/stores';

  const routeNames = {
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
    legal: 'Mentions légales'
  };

  $: segments = $page.url.pathname.split('/').filter(Boolean);
  $: breadcrumbs = generateBreadcrumbs(segments);
  
  function generateBreadcrumbs(segments) {
    const crumbs = [{ name: 'Accueil', path: '/' }];
    let currentPath = '';

    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      currentPath += `/${segment}`;

      if (!isNaN(segment)) {
        const parent = segments[i - 1];
        if (parent === 'campaigns') {
          crumbs.push({ name: 'Détail campagne', path: currentPath });
        } else if (parent === 'trees') {
          crumbs.push({ name: 'Détail arbre', path: currentPath });
        }
      } else {
        const name = routeNames[segment] ?? segment;
        crumbs.push({ name, path: currentPath });
      }
    }
    return crumbs;
  }
</script>

{#if breadcrumbs && breadcrumbs.length > 1}
  <nav class="breadcrumbs" aria-label="Fil d’Ariane">
    <ol>
      {#each breadcrumbs as crumb, index}
        <li>
          {#if index < breadcrumbs.length - 1}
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
  .breadcrumbs a {
    color: #246e15;
    text-decoration: none;
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .current {
    font-weight: 700;
    color: #333;
  }
</style>
