const { findUser } = require('../lib/users');
const { formatCurrency } = require('../lib/format');

// Builds a human-readable receipt line for an order.
// `order` looks like: { userId: number, total: number /* dollars */ }
function receiptLine(order) {
  const user = findUser(order.userId);
  const customer = user.name;
  const amount = formatCurrency(order.total);
  return `${customer} paid ${amount}`;
}

module.exports = { receiptLine };
