# analytics

Looks after numbers for the shop's team. Its main record is a **event**, which moves through: raw, counted.

- `src/routes.js`: the HTTP routes
- `src/eventService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
