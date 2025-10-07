<script>
  export let value = 0;
  export let showPercent = true;
</script>

<div class="progress-wrap">
  {#if showPercent}
    <p class="progress-label">{value}% de l'objectif atteint</p>
  {/if}
  <div
    class="progress-bar"
    role="progressbar"
    aria-valuenow={value}
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div class="progress" style="width: {value}%;"></div>
  </div>
</div>

<style>
.progress-wrap {
  display: grid;
  gap: .35rem;
  width: 100%;
}

.progress-label {
  margin: 0;
  font-size: 0.9rem;
  color: #ffffff;
  text-align: center;
}

.progress-bar {
  width: 100%;
  height: 14px;
  background: #e2e8f0;
  border-radius: 999px;
  overflow: hidden;
}

.progress {
  height: 100%;
  background: #2e7d32;
  transition: width 0.4s ease;
}
</style>