// Amounts are stored in kobo. Everything on Reelch is priced in naira; the currency is only passed
// so that a record kept in another currency is never shown as naira.
export function formatMoney(minor: number, currency = "NGN", options: { decimals?: boolean } = {}) {
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      minimumFractionDigits: options.decimals ? 2 : 0,
      maximumFractionDigits: 2,
    }).format(minor / 100);
  } catch {
    return `${currency} ${(minor / 100).toFixed(2)}`;
  }
}
