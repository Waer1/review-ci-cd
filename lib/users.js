// In-memory user directory.
const USERS = [
  { id: 1, name: 'Ada', email: 'ada@example.com' },
  { id: 2, name: 'Linus', email: 'linus@example.com' },
];

// Looks up a user by id. Returns `undefined` when no user matches — callers
// are expected to handle the missing case.
function findUser(id) {
  return USERS.find((u) => u.id === id);
}

module.exports = { findUser };
