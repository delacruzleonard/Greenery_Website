export function formatPhp(amount: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatFromPrice(amount: number) {
  return `From ${formatPhp(amount)} / night`;
}
