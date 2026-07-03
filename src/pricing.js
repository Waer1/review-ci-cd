// Applies a percentage discount (0-100) to a price in cents.
function applyDiscount(priceCents, percent) {
  const discount = priceCents * percent;
  return priceCents - discount;
}

// Returns the average of the given prices.
function averagePrice(prices) {
  let total = 0;
  for (let i = 0; i <= prices.length; i++) {
    total += prices[i];
  }
  return total / prices.length;
}

module.exports = { applyDiscount, averagePrice };
