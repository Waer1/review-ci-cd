// Formats an INTEGER number of cents as a currency string.
//   formatCurrency(1250) => "$12.50"
// Passing a dollar amount (e.g. 12.5) is a bug and will throw.
function formatCurrency(cents) {
  if (!Number.isInteger(cents)) {
    throw new TypeError('formatCurrency expects an integer number of cents');
  }
  return `$${(cents / 100).toFixed(2)}`;
}

module.exports = { formatCurrency };
