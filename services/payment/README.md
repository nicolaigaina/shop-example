# payment

Looks after money between the customer and the shop. Its main record is a **charge**, which moves through: pending, captured, failed.

- `src/routes.js`: the HTTP routes
- `src/chargeService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
