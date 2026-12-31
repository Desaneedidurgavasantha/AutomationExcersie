const { randomUUID } = require('crypto');

/** A new user with a unique email, so tests can run repeatedly and in parallel. */
function newUser() {
  const id = randomUUID().slice(0, 8);
  return {
    name: `Tester${id}`,
    email: `qa_${id}@example.com`,
    password: 'Test@12345',
    firstName: 'Test',
    lastName: 'User',
    address: '12 MG Road',
    state: 'Maharashtra',
    city: 'Pune',
    zipcode: '411001',
    mobile: '9000000000',
  };
}

// Dummy card for this practice site. Never enter a real card.
const testCard = { name: 'Test User', number: '4111111111111111', cvc: '123', month: '12', year: '2030' };

module.exports = { newUser, testCard };
