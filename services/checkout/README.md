# checkout

Looks after the steps from cart to order. Its main record is a **checkout**, which moves through: started, address, paying, done.

- `src/routes.js`: the HTTP routes
- `src/checkoutService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
