<script>
  import Icon from "@iconify/svelte";
</script>

<nav> 
  <div class="logo">
    <a href="/" aria-label="Retour à l’accueil">
    <img src="/greenroots-logo-blanc.webp" alt="logo GreenRoots blanc"/>
    </a>
  </div>

  <div class="nav-links-pages">
    <ul>
      <li><a href="/campaigns">Nos Campagnes</a></li>
      <li><a href="/trees">Nos arbres</a></li>
    </ul>
  </div>

  <div class="nav-links-log">
    <ul>
      <li><a href="/auth/login">Connexion</a></li>
      <li><a href="/auth/signup">Inscription</a></li>    
      <li><a href="/orders"><Icon icon="mdi:cart" width="24" height="24" /></a></li>
    </ul>
  </div>
</nav>

<style>
  nav {
    height : 60px;
    width :100%;
    background-color: #9d9d9d9a;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 1rem;
  }

  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  .nav-links-pages li a,
  .nav-links-log li a {
    text-decoration: none;
    margin: 0 10px;
    color: rgb(255, 255, 255);
  }

  li a:hover {
    color: #000000;
  }

  img {
    width: 20%;
  }
</style>