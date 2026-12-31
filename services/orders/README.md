# orders

Looks after an order from placed to delivered. Its main record is a **order**, which moves through: placed, packed, sent, delivered, returned.

- `src/routes.js`: the HTTP routes
- `src/orderService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
