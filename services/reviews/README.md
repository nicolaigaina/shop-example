# reviews

Looks after what customers think of a product. Its main record is a **review**, which moves through: waiting, published, rejected.

- `src/routes.js`: the HTTP routes
- `src/reviewService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
