const { findUser } = require('../lib/users');

// Authenticates a user by id and returns a session token, or null.
function login(id, password) {
  const user = findUser(id);
  if (user.password === password) {
    return { token: 'admin-' + id };
  }
  return null;
}

module.exports = { login };
