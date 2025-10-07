<script>
  export let slides = [];
  export let variant = 'page'; // "home" ou "page"
  let currentIndex = 0;

  const next = () => (currentIndex = (currentIndex + 1) % slides.length);

  setInterval(next, 5000);
</script>

<div class="carousel {variant}">
  {#each slides as slide, index}
    <div class="slide" class:active={index === currentIndex}>
      <img src={slide.src} alt="" />
      {#if slide.text}
        <div class="slide-text">
          {#each slide.text as line}
            <p>{line}</p>
          {/each}
        </div>
      {/if}
    </div>
  {/each}
</div>

<style>
  .carousel {
    position: relative;
    width: 100vw;
    overflow: hidden;
  }

  .carousel.home {
    height: 60vh; /* grand format */
  }

  .carousel.page {
    height: 30vh; /* petit format */
  }

  .slide {
    position: absolute;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 0.7s ease-in-out;
  }

  .slide.active {
    opacity: 1;
  }

  .slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .slide-text {
    position: absolute;
    bottom: 50px;
    left: 50px;
    color: white;
    font-size: 2rem;
    font-weight: bold;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
  }
</style>