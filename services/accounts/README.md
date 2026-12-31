# accounts

Looks after who the customers are. Its main record is a **customer**, which moves through: new, verified, closed.

- `src/routes.js`: the HTTP routes
- `src/customerService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
