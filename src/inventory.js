const { findUser } = require('../lib/users');

// Returns true if the user exists and has at least one reserved item.
// `store.getReservedCount(userId)` resolves to a number.
async function hasReservation(userId, store) {
  const user = findUser(userId);
  if (!user) return false;
  const count = store.getReservedCount(userId);
  return count > 0;
}

module.exports = { hasReservation };
