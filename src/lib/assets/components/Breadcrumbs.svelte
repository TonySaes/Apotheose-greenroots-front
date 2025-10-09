<script>
  import { page } from '$app/stores';
  
  const routeNames = {
    'campaigns': 'Campagnes',
    'trees': 'Arbres',
    'cart': 'Panier',
    'contact': 'Contact',
    'auth': 'Authentification',
    'signup': 'Inscription',
    'login': 'Connexion',
    'mycount': 'Mon compte',
    'edit': 'Éditer le profil',
    'orders': 'Commandes',
    'confirm': 'Confirmation',
    'legal': 'Mentions légales'
  };
  
  $: segments = $page.url.pathname.split('/').filter(segment => segment !== '');
  $: breadcrumbs = generateBreadcrumbs(segments);
  
 async function generateBreadcrumbs(segments) {
  const crumbs = [{ name: 'Accueil', path: '/' }];
  let currentPath = '';
  
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    currentPath += `/${segment}`;
    
    if (!isNaN(segment)) {
      const parentSegment = segments[i-1];
      if (parentSegment === 'campaigns') {
        crumbs.push({ name: 'Détail campagne', path: currentPath });
      } else if (parentSegment === 'trees') {
        crumbs.push({ name: 'Détail arbre', path: currentPath });
      }
    } else {
      const name = routeNames[segment] || segment;
      crumbs.push({ name, path: currentPath });
    }
  }
  
  return crumbs;
}
</script>

{#if breadcrumbs.length > 1}
  <nav class="breadcrumbs">
    {#each breadcrumbs as crumb, index}
      {#if index < breadcrumbs.length - 1}
        <a href={crumb.path}>{crumb.name}</a>
        <span class="separator">/</span>
      {:else}
        <span class="current">{crumb.name}</span>
      {/if}
    {/each}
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

  a {
    color: #246e15;
    text-decoration: none;
    margin-right: 5px;
  }

  a:hover {
    text-decoration: underline;
  }

  .separator {
    color: #666;
    margin: 0 5px;
  }

  .current {
    font-weight: bold;
    color: #333;
  }
</style>