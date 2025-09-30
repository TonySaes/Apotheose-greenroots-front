
   <script>
const buttons = document.querySelectorAll(".btn");
const slides = document.querySelectorAll(".slide");

// Tableau d'image : [0, 1, 2]

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const calcNextSlide = e.target.id === "next" ? 1 : -1;
    const slideActive = document.querySelector(".active");

    newIndex = calcNextSlide + [...slides].indexOf(slideActive);

    if (newIndex < 0) newIndex = [...slides].length - 1;
    if (newIndex >= [...slides].length) newIndex = 0;
    slides[newIndex].classList.add("active");

    slideActive.classList.remove("active");
  });
});


   </script>
   
   <body>
<header>
    <div class="carousel">
      <button class="btn" id="prev">&#10096;</button>
      <button class="btn" id="next">&#10097;</button>
      <ul>
        <li class="slide">
          <img src="./img/carousel3.webp" alt="image carousel">
          <div class="slide-text">
          <p>Planter un arbre </p>
          <p>C'est écrire une histoire</p>
        </div>
        </li>
        <li class="slide active">
          <img src="./img/carousel1.webp" alt="image carousel">
          <div class="slide-text">
        <p>Petits gestes </p>
          <p>Grandes Forêts</p>
        </div>
        </li>
        <li class="slide">
          <img src="./img/carousel2.webp" alt="image carousel">
          <div class="slide-text">
          <p>Un arbre aujourd'hui </p>
          <p>Des forêts demain</p>
        </div>
        </li>
      </ul>
    </div>
  </header>

  <main>
<h1> GreenRoots, c'est quoi ?</h1>
 <div class="presentation-text">
    <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum </p>

    <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum </p>

    <p> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum </p>
</div>

 </main>
  
<section>
    <h1> Nos campagnes en cours</h1>
    
    <ul>
        <li class="promotion-campaign">
            <p class = "promotion-country"> Espagne </p>
          <img src="./img/hetre_commun.jpg" alt="image carousel">
          <div class="bottom-text-objectif">
          <p> Objectif </p>
        <p> 20 000 hêtres</p>
        <p> barre de progression à intégrer </p>
   </div>
    </li>
    
        <li class="promotion-campaign">
            <p class = "promotion-country"> Espagne </p>
          <img src="./img/acacia.jpg" alt="image carousel">
          <p> Objectif </p>
        <p> 20 000 hêtres</p>
        <p> barre de progression à intégrer </p>
        </li>
        <li class="promotion-campaign">
            <p class = "promotion-country"> Espagne </p>
          <img src="./img/cerisier.jpg" alt="image carousel">
          <p> Objectif </p>
        <p> 20 000 hêtres</p>
        <p> barre de progression à intégrer </p>
        </li>
        <li class="promotion-campaign">
            <p class = "promotion-country"> Espagne </p>
          <img src="./img/erable.jpg" alt="image carousel">
          <p> Objectif </p>
        <p> 20 000 hêtres</p>
        <p> barre de progression à intégrer </p>
        </li>
        <li class="promotion-campaign">
        <p class = "promotion-country"> Espagne </p>
          <img src="./img/peuplier.jpg" alt="image carousel">
          <p> Objectif </p>
        <p> 20 000 hêtres</p>
        <p> barre de progression à intégrer </p>
        </li>
    </ul>
</section>
</body>
        
        
        