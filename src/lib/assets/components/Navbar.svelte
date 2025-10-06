<script>
  import { login, auth, logout } from '$lib/stores/auth.js';
  import { cart } from "$lib/stores/cart";
  import Icon from "@iconify/svelte";
  
  // State management
  let isConnexionModalOpen = $state(false);
  let isMenuOpen = $state(false);
  let formData = $state({
       mail: '',
       password: ''
   });
   let errorMsg = $state('');
   let successMsg = $state('');

  // DOM event handlers
  function toggleModal() {
    isConnexionModalOpen = !isConnexionModalOpen;
  };
  function closeOnBackdrop(e) {
    if (e.target === e.currentTarget) {
      isConnexionModalOpen = false;
    }
  };
  function closeOnEscapeKey(e) {
    if (e.key === 'Escape') {
      isConnexionModalOpen = false;
    }
  };
  function handleLogout() {
    logout()
    window.location.href = '/'; // Redirect to homepage after logout
  }
  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }
  function closeMenu() {
    isMenuOpen = false;
  }

  // API call for form login
  async function loginFetch() {
      const { token } = auth.get();
      try {
          const response = await fetch('http://localhost:3000/api/auth/login', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify(formData)
          });
          if (!response.ok) throw new Error('Erreur API :' + response.status);
          if (response.status === 401) {
              logout();
              throw new Error('Unauthorized');
          }
          const data = await response.json();
          login({ token: data.token, mail: formData.mail });

          // Optionally reset form fields
          formData = { mail: '', password: '' };
          successMsg = 'Connexion réussie !';

          // Clear success message after 3 seconds
          setTimeout(() => { successMsg = ''; }, 3000);
          isConnexionModalOpen = false;
      } catch (err) {
          console.error('Erreur login :', err);
          errorMsg = 'Erreur de connexion. Veuillez réessayer.';
          // Clear error message after 5 seconds
          setTimeout(() => { errorMsg = ''; }, 5000);
      }
  }
</script>

<nav> 
  <div class="logo">
    <a href="/" aria-label="Retour à l’accueil">
    <img src="/greenroots-logo-blanc.webp" alt="logo GreenRoots blanc" class="logo-navbar"/>
    </a>
  </div>
  <div class="nav-links">
    <div class="nav-links-pages">
      <ul>
        <li><a href="/campaigns">Campagnes</a></li>
        <li><a href="/trees">Arbres</a></li>
      </ul>
    </div>
  <div class="nav-links-log">
    <ul>
      {#if !$auth.token}        
        <li>
          <button
          class="connexion-button" 
          onclick={event => {
            event.preventDefault(); 
            toggleModal();
            }}>
            Connexion
          </button>
        </li>
        <li><a href="/auth/signup">Inscription</a></li>
      {:else}
        <li><a href="/auth/mycount">Mon profil</a></li>
        <li>
          <button
          class="connexion-button" 
          onclick={handleLogout}>
            Déconnexion
          </button>
        </li>
      {/if}    
        <li class="cart-wrapper"><a href="/cart" class="cart-link">
          <Icon icon="mdi:cart" width="24" height="24" />
          {#if $cart.length > 0}
            <span class="cart-count">
              {$cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          {/if}
        </a></li>
      </ul>
    </div>
  </div>
  <div class="burger-menu" onClick={toggleMenu}>
    &#9776;
  </div>
  {#if isMenuOpen}
    <div class="nav-links open">
      <div class="close-button" onClick={closeMenu}>
        &times; <!-- croix pour fermer -->
      </div>
      <ul>
        <li><a href="/campaigns" onClick={closeMenu}>Campagnes</a></li>
        <li><a href="/trees" onClick={closeMenu}>Arbres</a></li>
        <li><a href="/auth/login" onClick={closeMenu}>Connexion</a></li>
        <li><a href="/auth/signup" onClick={closeMenu}>Inscription</a></li>
        <li><a href="/cart" onClick={closeMenu}>Panier</a></li>
      </ul>
    </div>
  {/if}
</nav>
{#if isConnexionModalOpen}
  <div 
    class="modal-backdrop" 
    aria-label="Connexion" 
    role="dialog" 
    aria-modal="true"
    tabindex="-1"
    onclick={closeOnBackdrop}
    onkeydown={(event) => {closeOnEscapeKey(event)}}
  >
    <form 
      method="POST"
      class="login-form" 
      onsubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        loginFetch();
      }}
    >
      <div 
        onclick={stopPropagation}
        onkeydown={stopPropagation}
        role="none"
      >
        <label>
          Email
          <input id="mail" name="mail" type="email" bind:value={formData.mail} required>
        </label>
        <label class="password-field">
          Mot de passe
          <input id="password" name="password" type="password" bind:value={formData.password} required>
          <div class="password-tooltip">
            <strong>Exigences du mot de passe :</strong><br>
            • 6 caractères minimum<br>
            • 1 majuscule<br>
            • 1 minuscule<br>
            • 1 chiffre<br>
            • 1 caractère spécial
          </div>
        </label>
        {#if errorMsg}
          <p class="error-message" role="alert">{errorMsg}</p>
        {/if}
        {#if successMsg}
          <p class="success-message" role="alert">{successMsg}</p>
        {/if}
        <button type="submit" class="login-button">Se connecter</button>
        <p class="signup-link">
          Pas encore de compte ? 
          <button 
            type="button"
            class="link-button"
            onclick={() => {
              isConnexionModalOpen = false;
              // Navigate to signup
              window.location.href = '/auth/signup';
            }}
          >
            S'inscrire
          </button>
        </p>
      </div>
    </form>
  </div>
{/if}

<style>
  /* === NAVBAR === */
  nav {
    height : 10vh;
    width :100%;
    background-color: #9d9d9d62;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 2rem;
    /* position: absolute; */
    position: fixed;
    top: 0;
    left: 0;
    z-index: 10;
  }
  .nav-links-pages, .nav-links-log {
    display: flex;
    align-items: center;
  }
  .nav-links {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    align-items: center;
    width: 50%;
  }
  ul {
    list-style-type: none;
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 0;
  }
  .nav-links-pages li a,
  .nav-links-log li a {
    text-decoration: none;
    margin: 0 10px;
    color: rgb(255, 255, 255);
    font-weight: bold;
  }
  .connexion-button {
    background: none;
    border: none;
    color: inherit;
    text-decoration: none;
    padding: 0;
    font: inherit;
    font-weight: bold;
    color: rgb(255, 255, 255);
    margin: 0 10px;
  }
  .connexion-button:hover {
    color: #ffffff;
    text-shadow: 0px 0px 12px rgb(255, 255, 255) ;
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
  /* BURGER MENU */
  .burger-menu {
    display: none;
    font-size: 2rem;
    cursor: pointer;
    color: white;
  }
  img {  background: none;
    border: none;
    color: inherit;
    text-decoration: underline;
    cursor: pointer;
    padding: 0;
    font: inherit;
    width: 20%;
  }
  /* Connexion Modal*/
  .modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000; /* Plus élevé que la navbar (10) */
  }
  .modal-backdrop .login-form {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    max-width: 400px;
    width: 90%;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  }
  .modal-backdrop label {
    display: block;
    margin-bottom: 1rem;
    font-weight: bold;
  }
  .modal-backdrop input {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    margin-top: 0.25rem;
    box-sizing: border-box;
  }
  .modal-backdrop .login-button{
    width: 100%;
    padding: 0.75rem;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
    margin-top: 1rem;
  }
  .modal-backdrop .login-button:hover {
    background-color: #45a049;
  }
  .signup-link {
    text-align: center;
    margin-top: 1rem;
    color: #666;
    font-size: 0.9rem;
  }
  .error-message {
    color: red;
    font-weight: bold;
    margin-top: 0.5rem;
  }
  .success-message {
    color: green;
    font-weight: bold;
    margin-top: 0.5rem;
  }
  .link-button {
    background: none;
    border: none;
    color: inherit;
    text-decoration: underline;
    cursor: pointer;
    padding: 0;
    font: inherit;
    font-weight: bold;
    color: #4CAF50;
  }
  .link-button:hover {
    text-decoration: none;
  }
  .password-field {
    position: relative;
  }
  .password-tooltip {
    visibility: hidden;
    opacity: 0;
    position: absolute;
    top: 100%;
    left: 0;
    background-color: #333;
    color: white;
    padding: 10px;
    border-radius: 6px;
    font-size: 12px;
    white-space: nowrap;
    z-index: 1001;
    transform: translateY(5px);
    transition: opacity 0.3s, visibility 0.3s, transform 0.3s;
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    font-weight: normal;
  }
  .password-tooltip::before {
    content: "";
    position: absolute;
    top: -5px;
    left: 20px;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-bottom: 5px solid #333;
  }
  .password-field:hover .password-tooltip {
    visibility: visible;
    opacity: 1;
    transform: translateY(0);
  }

  /* CART */
  .cart-wrapper {
    position: relative;
  }
  .cart-count {
    position: absolute;
    top: -6px;
    right: -10px;
    background: red;
    color: white;
    border-radius: 50%;
    padding: 2px 6px;
    font-size: 0.7rem;
    font-weight: bold;
    line-height: 1;
  }

  /* Responsive : Mobile jusqu’à 425px */
  @media (max-width: 425px) {
    nav {
      position: fixed;
      top: 0;
      left: 0;
      width: 56%;
      overflow: hidden;
      height: 8vh;
      padding: 0 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 10;
    }
    .logo {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .logo-navbar {
      width: 150px;
      height: auto;
      margin: 0;
    }
    .nav-links {
      display: none;
      width: auto;
    }
    .burger-menu {
      display: block;
      font-size: 2rem;
      position: absolute;
      right: 1rem;
      cursor: pointer;
      color: white;
      z-index: 20;
    }
    .close-button {
      position: absolute;
      top: 1rem;
      right: 1rem;
      font-size: 2rem;
      color: white;
      cursor: pointer;
    }
  }
</style>