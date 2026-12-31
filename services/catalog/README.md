# catalog

Looks after everything the shop sells. Its main record is a **product**, which moves through: draft, listed, hidden.

- `src/routes.js`: the HTTP routes
- `src/productService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
