// Applies a percentage discount to a price.
function applyDiscount(price, percent) {
  const discounted = price - price * percent;
  return discounted;
}

module.exports = { applyDiscount };
