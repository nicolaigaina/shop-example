// Tries to log in to the example shop: node login.js EMAIL PASSWORD
import { createLogin } from './services/accounts/src/login.js';
import { hash } from './services/accounts/src/passwords.js';

const anna = { name: 'Anna', hash: await hash('blue-bike-42') };
const login = createLogin(new Map([['anna@example.com', anna]]));
const answer = await login(...process.argv.slice(2));
console.log(answer.ok ? `Welcome back, ${answer.name}!` : 'Wrong email or password.');
