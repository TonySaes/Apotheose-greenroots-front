export function formatPriceToDisplay(priceInCents) {
  const priceInEuros = priceInCents / 100;
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(priceInEuros);
};

