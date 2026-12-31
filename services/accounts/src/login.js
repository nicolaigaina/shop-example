import { matches } from './passwords.js';

// Logs a customer in with email and password.
export function createLogin(customers) {
  return async function login(email, password) {
    const customer = customers.get(email);
    if (!customer) return { ok: false };

    const right = await matches(password, customer.hash);
    if (!right) return { ok: false };
    return { ok: true, name: customer.name };
  };
}
