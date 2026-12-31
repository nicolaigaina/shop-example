# support

Looks after questions and complaints. Its main record is a **ticket**, which moves through: open, waiting, solved.

- `src/routes.js`: the HTTP routes
- `src/ticketService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
