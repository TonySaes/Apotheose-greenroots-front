<script>
  // Svelte 5 (Runes)
  import { formatDateToDisplay, formatDateToIso } from "$lib/utils/DateFormatter.js";
  import { formatPriceToDisplay } from "$lib/utils/PriceFormatter";

  const { order } = $props();

  // Helpers
  const dateIso = (d) => formatDateToIso(d);
  const dateDisplay = (d) => formatDateToDisplay(d);
  const priceDisplay = (p) => formatPriceToDisplay(p);
</script>

<article class="order-card" aria-labelledby={`order-${order?.id}-title`} itemscope itemtype="http://schema.org/Order">
  <h3 id={`order-${order?.id}-title`} class="order-number">
    {order?.order_number}
  </h3>

  <p class="order-date">
    Date :
    <time datetime={dateIso(order?.created_at)}>{dateDisplay(order?.created_at)}</time>
  </p>

  <div class="order-details">
    <table>
      <caption class="sr-only">Détail de la commande {order?.order_number}</caption>
      <thead>
        <tr>
          <th scope="col">Produit</th>
          <th scope="col">Quantité</th>
          <th scope="col">Prix unitaire</th>
          <th scope="col">Sous-total</th>
        </tr>
      </thead>
      <tbody>
        {#each order?.order_lines ?? [] as line}
          <tr>
            <td>{line?.tree?.name}</td>
            <td>{line?.quantity}</td>
            <td>{priceDisplay(line?.unit_price)}</td>
            <td>{priceDisplay(line?.total_price)}</td>
          </tr>
        {/each}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" colspan="3" class="total-label">Total</th>
          <td class="total-order">{priceDisplay(order?.total_price)}</td>
        </tr>
      </tfoot>
    </table>
  </div>
</article>

<style>
  .order-card{
    background:#fff;
    border:1px solid rgba(36,110,21,.12);
    border-radius:16px;
    box-shadow:0 8px 24px rgba(0,0,0,.06);
    padding:1rem 1.1rem 1.25rem;
    margin: .9rem 0;
    transition: box-shadow .2s ease, transform .2s ease;
  }
  .order-card:hover{
    box-shadow:0 12px 28px rgba(0,0,0,.08);
    transform: translateY(-1px);
  }
  .order-number{
    margin:.25rem 0 .25rem;
    font-size:1.05rem;
    font-weight:700;
    letter-spacing:.3px;
    color:#17351b;
  }
  .order-date{
    margin:0 0 .75rem;
    font-size:.92rem;
    color:#3b4a3f;
  }
  .order-date time{
    padding:.15rem .5rem;
    border-radius:999px;
    background:#f1f8f3;
    border:1px solid rgba(36,110,21,.16);
    display:inline-block;
    margin-left:.35rem;
  }
  .order-details{
    border:1px solid rgba(36,110,21,.12);
    border-radius:12px;
    overflow:hidden;
    background:#f9fbfa;
    overflow-x:auto;
    -webkit-overflow-scrolling: touch;
  }
  .order-details table{
    width:100%;
    border-collapse: separate;
    border-spacing: 0;
    min-width: 620px;
    background:#fff;
  }
  .order-details thead th{
    text-align:left;
    font-size:.85rem;
    text-transform:uppercase;
    letter-spacing:.06em;
    color:#2a5b2b;
    background:#f3f8f5;
    border-bottom:1px solid rgba(36,110,21,.18);
    padding:.8rem .9rem;
  }
  .order-details tbody td{
    padding:.85rem .9rem;
    border-bottom:1px solid rgba(36,110,21,.08);
    color:#132016;
    font-size:1rem;
  }
  .order-details tbody tr:nth-child(odd) td{
    background:#fbfdfc;
  }
  .order-details tfoot th,
  .order-details tfoot td{
    padding:.9rem .9rem;
    font-weight:700;
    background:#f7fbf8;
    border-top:1px solid rgba(36,110,21,.18);
  }
  .total-label{
    text-transform:uppercase;
    letter-spacing:.05em;
    color:#2a5b2b;
  }
  .total-order{
    font-size:1.05rem;
    color:#17351b;
  }
  .sr-only{
    position:absolute !important;
    height:1px; width:1px;
    overflow:hidden; clip:rect(1px,1px,1px,1px);
    white-space:nowrap; border:0; padding:0; margin:-1px;
  }
</style>
