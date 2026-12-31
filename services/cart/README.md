# cart

Looks after what a customer is about to buy. Its main record is a **cart**, which moves through: open, abandoned, converted.

- `src/routes.js`: the HTTP routes
- `src/cartService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
