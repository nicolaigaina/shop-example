# inventory

Looks after how many of each product are in each warehouse. Its main record is a **stockItem**, which moves through: available, low, out.

- `src/routes.js`: the HTTP routes
- `src/stockItemService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
