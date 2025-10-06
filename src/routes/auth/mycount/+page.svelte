<script>
  import { onMount } from "svelte";

  import { formatDateToDisplay, formatDateToIso } from "../../../lib/utils/DateFormatter.js";
  import { formatPriceToDisplay } from "../../../lib/utils/PriceFormatter";
  let user = {};
  let orders = [];

  // Carousel
  let currentIndex = 0;
  const slides = [
    { src: "/img-trees/carousel1.webp",},
    { src: "/img-trees/carousel2.webp",},
    { src: "/img-trees/carousel3.webp",}
  ];
  function next() {
    currentIndex = (currentIndex + 1) % slides.length;
  };
  
  // API calls to get user info and orders
  async function fetchMe() {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:3000/api/users/me', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Erreur API : ' + response.status);
      const data = await response.json();
      user = data.user;
      // Process user info data
    } catch (err) {
      console.error("Erreur fetchUserInfo :", err);
    }
  };

  async function fetchUserOrders() {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:3000/api/users/me/orders', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Erreur API : ' + response.status);
      const data = await response.json();
      orders = data.orders;
      console.log(orders);
      // Process user orders data
    } catch (err) {
      console.error("Erreur fetchUserOrders :", err);
    }
  };

  // API calls to delete account
  async function deleteAccount() {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:3000/api/users/me', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Erreur : ' + response.status);
      // Clear user data and token
      user = {};
      orders = [];
      localStorage.removeItem('token');
      localStorage.removeItem('mail');
      // Redirect to home page after account deletion
      window.location.href = '/';
    } catch (err) {
      console.error("Erreur lors de la suppression du compte :", err);
    }
  };

  // date and price formatting for order display
  const dateIso = (date) => formatDateToIso(date);
  const dateDisplay = (date) => formatDateToDisplay(date);
  const priceDisplay = (price) => formatPriceToDisplay(price);

  onMount(() => {
    fetchMe();
    fetchUserOrders();
    // Automatic carousel change every 5 seconds
    setInterval(() => {
      next();
    }, 5000);
    document.title = "Mon Profil - GreenRoots";
  });
</script>

<header>
<div class="carousel">
  {#each slides as slide, index}
    <div class="slide" class:active={index === currentIndex}>
      <img src={slide.src} alt="" loading="lazy" decoding="async" fetchpriority="low"/> 
    </div>
  {/each}
</div>
</header>

<h1 class="profile-title">Mon compte</h1>
<section class="profile-section">
  <h2 class="profile-subtitle">Informations Personnelles</h2>
    <dl class="profile-info">
      <div><dt>Nom</dt><dd>{user.lastname}</dd></div>
      <div><dt>Prénom</dt><dd>{user.firstname}</dd></div>
      <div><dt>Email</dt><dd>{user.mail}</dd></div>
      <div><dt>Téléphone</dt><dd>{user.phone_number}</dd></div>
      <div><dt>Adresse</dt><dd>{user.address_number} {user.address_streetname}</dd></div>
      <div><dt>Code Postal</dt><dd>{user.postal_code}</dd></div>
      <div><dt>Ville</dt><dd>{user.city}</dd></div>
      <!-- <div><dt>Pays</dt><dd>{user.country}</dd></div> -->
    </dl>
  <div class="profile-cta">
    <a href="/auth/mycount/edit" class="cta edit">Modifier</a>
    <button 
      class="cta delete"
      onclick={deleteAccount}
    >Supprimer mon compte
    </button>
  </div>
</section>
<section class="order-section">
  <h2 class="order-subtitle">Mes commandes</h2>
  {#if orders && orders.length > 0}
    {#each orders as order}
    <article class="order-card">
      <h3 id={`order-${order.id}-title`} class="order-number">
          {order.order_number}
        </h3>

        <p class="order-date">
          Date :
          <time datetime={dateIso(order.created_at)}>{dateDisplay(order.created_at)}</time>
        </p>
        <div class="order-details">
          <table>
            <caption class="sr-only">Détail de la commande {order.order_number}</caption>
            <thead>
              <tr>
                <th scope="col">Produit</th>
                <th scope="col">Quantité</th>
                <th scope="col">Prix unitaire</th>
                <th scope="col">Sous-total</th>
              </tr>
            </thead>
            <tbody>
              {#each order.order_lines as line}
                <tr>
                  <td>{line.tree?.name}</td>
                  <td>{line.quantity}</td>
                  <td>{priceDisplay(line.unit_price)}</td>
                  <td>{priceDisplay(line.total_price)}</td>
                </tr>
              {/each}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colspan="3" class="total-label">Total</th>
                <td class="total-order">{priceDisplay(order.total_price)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
    </article>
  {/each}
  {:else}
    <p>Aucune commande trouvée.</p>
  {/if}
</section>

<style>

/* Carousel Styles */
.carousel {
  height: 30vh;
  width: 100vw;
  left : 0;
  position: relative;
  z-index: 1;
  margin-bottom : 4rem;
}
.slide {
  position: absolute;
  height: 100%;
  width: 100%;
  opacity: 0;
  transition: 0.4s ease-in-out;
}
.slide.active {
  opacity: 1;
}
.slide img {
  display: block;
  height: 100%;
  width: 100%;
  object-fit: cover;
}

/* Profile Styles */
.profile-title{
  font-size: 2.5rem;
  background: linear-gradient(90deg, #246e15, #000000);
  -webkit-background-clip: text; /* nécessaire pour Chrome, Safari */
  -webkit-text-fill-color: transparent;
  background-clip: text; /* support expérimental sur Firefox */
  color: transparent; /* fallback */
  margin-bottom: 2rem;
} 
.profile-section {
  margin: 0 2rem; padding: 2rem;
  border-bottom: 2px solid #246e15; border-right: 1px solid #246e15; border-left: 1px solid #246e15;
  border-radius: 0 0 0 10px; background-color: #f0f8ff;
  display: flex; flex-direction: column; align-items: center; gap: 1rem; width: min(900px, 95%);
}
.profile-info {
  display: grid; gap: .5rem; font-size: 1.05rem; line-height: 1.6;
}
.profile-info dt { font-weight: 700; }
.profile-info dd { margin: 0; }

.profile-cta {
  display: flex; gap: 1rem; margin-top: 1.5rem;
}
.cta {
  margin-top: 1.5rem;
  padding: 0.6rem 1.2rem;
  background-color: #246e15;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
}
.delete {
  background-color: #b30000;
}

/* Order Styles */
.order-section {
  margin: 0 2rem; padding: 2rem;
  border-bottom: 2px solid #246e15; border-right: 1px solid #246e15; border-left: 1px solid #246e15;
  border-radius: 0 0 0 10px; background-color: #f0f8ff;
  width: min(1000px, 95%);
}
.order-subtitle {
  text-align: center;
}
.order-card {
  background: #fff; 
  border-radius: 8px; 
  padding: 1rem;
  box-shadow: 0 2px 4px rgba(0,0,0,.1); 
  margin-bottom: 1rem;
}
.order-date {
  margin: 0.25rem 0.75rem;
}
.order-details table { 
  width: 100%; 
  border-collapse: collapse; 
}
.order-details th, 
.order-details td { 
  padding: .5rem .6rem; 
  text-align: left; 
}
.order-details thead th { 
  background: #E0F7FF; 
}
.order-details tbody tr:nth-child(even) { 
  background: #f7fbff; 
}
.total-label { 
  text-align: right; 
}
.total-order { 
  font-weight: 800; 
  color: #b30000; 
}
.order-number {
  font-weight: bold;
  background-color:#15686e94 ;
  margin-bottom: 0.5rem;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.589) ;
}
.total-order {
  font-weight: bold;
  color: #ff0000;
  margin-top: 0.5rem;
}
</style>