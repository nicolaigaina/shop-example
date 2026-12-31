import { matches } from './passwords.js';

// Logs a customer in with email and password.
export function createLogin(customers) {
  return async function login(email, password) {
    const customer = customers.get(email);
    if (!customer) return { ok: false };

    if (!matches(password, customer.hash)) return { ok: false };
    customer.lastLoginAt = new Date().toISOString();
    return { ok: true, name: customer.name };
  };
}
