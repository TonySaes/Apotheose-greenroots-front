<script>
  import { onMount } from "svelte";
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
  function prev() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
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
  }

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
  }

  onMount(() => {
    fetchMe();
    fetchUserOrders();
    // Automatic carousel change every 5 seconds
    setInterval(() => {
      next();
    }, 5000);
  });
</script>

<header>
<div class="carousel">
  {#each slides as slide, index}
    <div class="slide" class:active={index === currentIndex}>
      <img src={slide.src} alt=""/> 
      <!-- alt={slide.text[0]}  -->
      
      <!-- <div class="slide-text">
        {#each slide.text as line}
          <p>{line}</p>
        {/each}
      </div> -->
    </div>
  {/each}
</div>
</header>

<h1 class="profile-title">Mon Profil</h1>

<section class="profile-section">
  <h2 class="profile-subtitle">Informations Personnelles</h2>
  <div class="profile-info">
    <p>Nom : {user.lastname} </p>
    <p>Prénom : {user.firstname} </p>
    <p>Email : {user.mail} </p>
  </div>
  <a href="/auth/mycount/edit" class="profile-edit-cta">Modifier</a>
</section>
<section class="order-section">
  <h2 class="order-subtitle">MES COMMANDES</h2>
  {#if orders && orders.length > 0}
    {#each orders as order}
    <div class="order-card">
      <p class="campaign-title">{order.order_number}</p>
      <div class="order-details">
        <p>Date : {new Date(order.created_at).toLocaleDateString("fr-FR")}</p>
        {#each order.order_lines as line}
          <p>Produit : {line.tree?.name}</p>
          <p>Quantité : {line.quantity}</p>
          <p>Prix Unitaire : {line.unit_price/100}€</p>
          <p>Sous-total : {line.total_price/100}€</p>
        {/each}
        <p class="total-order">Total : {order.order_lines.reduce((total, line) => total + line.total_price, 0)/100}€</p>
    </div>  
  </div>
  {/each}
  {:else}
    <p>Aucune commande trouvée.</p>
  {/if}
</section>

<style>

.carousel {
  height: 30vh;
  width: 100vw;
  left : 0;
  position: relative;
  z-index: 1;
  margin-bottom : 4rem;
}

/* .carousel button {
  position: absolute;
  background: none;
  border: none;
  outline: none;
  font-size: 2.6rem;
  z-index: 2;
  cursor: pointer;
  color: rgb(243, 241, 241);
  transform: translateY(-50%);
  top: 50%;
}
.prev {
  left: 5px;
}
.next {
  right: 5px;
} */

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

.profile-title{
  font-size: 2.5rem;
  background: linear-gradient(90deg, #246e15, #000000);
  -webkit-background-clip: text; /* nécessaire pour Chrome, Safari */
  -webkit-text-fill-color: transparent; /* rend le texte transparent pour laisser apparaître le bg */
  background-clip: text; /* support expérimental sur Firefox */
  color: transparent; /* fallback */
  margin-bottom: 2rem;
} 

.profile-section {
  margin: 2rem;
  padding: 2rem;
  border-bottom: 2px solid #246e15;
  border-right: 1px solid #246e15;
  border-left : 1px solid #246e15;
  border-radius: 0 0 0 10px;
  background-color: #f0f8ff;
  display : flex;
  flex-direction : column;
  justify-content: space-between;
  align-items: center;
  width: 50%;
}

.profile-info {
  margin-top: 1rem;
  font-size: 1.2rem;
  line-height: 1.6;
}

.order-section {
  margin: 2rem;
  padding: 2rem;
  border-bottom: 2px solid #246e15;
  border-right: 1px solid #246e15;
  border-left : 1px solid #246e15;
  border-radius: 0 0 0 10px;
  background-color: #f0f8ff;
  display : grid ; 
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;  
  width: 50%;
}
.order-subtitle {
  text-align: center;
}

.profile-edit-cta {
  margin-top: 1.5rem;
  padding: 0.6rem 1.2rem;
  background-color: #246e15;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
}

.order-card {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.campaign-title {
  font-weight: bold;
  background-color:#15686e94 ;
  margin-bottom: 0.5rem;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.589) ;
}

.order-details p {
  margin: 0.3rem 0;
  background: #E0F7FF;
  font-size: 1rem;
  color: #333333;
}

.total-order {
  font-weight: bold;
  color: #ff0000;
  margin-top: 0.5rem;
}
</style>