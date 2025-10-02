<script>

    let currentIndex = 0;

    const slides = [
        { src: "/img-trees/carousel1.webp",},
        { src: "/img-trees/carousel2.webp",},
        { src: "/img-trees/carousel3.webp",}
    ];


     function next() {
    currentIndex = (currentIndex + 1) % slides.length;
  }

  function prev() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  }
</script>

<header>
<div class="carousel">
  <button class="prev" on:click={prev}>&#10096;</button>
  <button class="next" on:click={next}>&#10097;</button>

  {#each slides as slide, index}
    <div class="slide" class:active={index === currentIndex}>
      <img src={slide.src} alt={slide.text[0]} />
      <div class="slide-text">
        {#each slide.text as line}
          <p>{line}</p>
        {/each}


      </div>
    </div>
  {/each}
</div>
</header>
  

<section>
 <div class="profile-section">
    <h1>Mon Profil</h1>
    <div class="profile-info">
        <h2>Informations Personnelles</h2>
        <p>Nom </p>
        <p></p>
        <p>Prénom </p>
        <p></p>
        <p>Email </p>
        <p></p>
    </div>  
 </div>
</section>

<section>
<h1> MES COMMANDES  </h1>

<div class="order-section">
    <div class="order-card">
        <p class="campaign-title"> HêtreCampagne ESPAGNE</p>
        <div class="order-details">
        <p>Date : 15/11/2026</p>
        <p>Numéro de commande : GR 20261115001</p>
        <p>Quantité : 3</p>
        <p>Prix Unitaire : 12€</p>
        <p class="total-order">Total : 36€</p>
        </div>  
    </div>
    <div class="order-card">
        <p class="campaign-title">Campagne ESPAGNE</p>
        <div class="order-details">
        <p>Date : 15/11/2026</p>
        <p>Numéro de commande : GR 20261115001</p>
        <p>Quantité : 3</p>
        <p>Prix Unitaire : 12€</p>
        <p class="total-order">Total : 36€</p>
        </div>  
    </div>
    <div class="order-card">
        <p class="campaign-title">Campagne ESPAGNE</p>
        <div class="order-details">
        <p>Date : 15/11/2026</p>
        <p>Numéro de commande : GR 20261115001</p>
        <p>Quantité : 3</p>
        <p>Prix Unitaire : 12€</p>
        <p class="total-order">Total : 36€</p>
        </div>  
    </div>
    <div class="order-card">
        <p class="campaign-title">Campagne ESPAGNE</p>
        <div class="order-details">
        <p>Date : 15/11/2026</p>
        <p>Numéro de commande : GR 20261115001</p>
        <p>Quantité : 3</p>
        <p>Prix Unitaire : 12€</p>
        <p class="total-order">Total : 36€</p>
        </div>  
    </div>
    </div>
    
</section>

<style>

    .carousel {
  height: 80vh;
  width: 100vw;
  left : 0;
  position: relative;
  z-index: 1;
  margin-bottom : 4rem;
}
.carousel button {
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

h1 {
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
    flex-direction : row;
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