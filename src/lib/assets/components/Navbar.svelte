<script>
  import Icon from "@iconify/svelte";
</script>

<nav> 
  <div class="logo">
    <a href="/" aria-label="Retour à l’accueil">
    <img src="/greenroots-logo-blanc.webp" alt="logo GreenRoots blanc" class="logo-navbar"/>
    </a>
  </div>

  <div class="nav-links-pages">
    <ul>
      <li><a href="/campaigns">Campagnes</a></li>
      <li><a href="/trees">Arbres</a></li>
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
    height : 10vh;
    width :100%;
    background-color: #9d9d9d62;
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    z-index: 10;
  }
  .nav-links-pages, .nav-links-log {
    display: flex;
    align-items: center;
  }
  
  ul {
    list-style-type: none;
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  .nav-links-pages li a,
  .nav-links-log li a {
    text-decoration: none;
    margin: 0 10px;
    color: rgb(255, 255, 255);
    font-weight: bold;
  }

  .logo-navbar:hover {
        filter : hue-rotate(90deg);
        filter : saturate(500%);
        transition : ease-in-out 1s;
    }

  li a:hover {
    color: #ffffff;
    text-shadow: 0px 0px 12px rgb(255, 255, 255) ;

  }

  img {
    width: 20%;
  }
</style>