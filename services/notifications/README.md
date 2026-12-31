# notifications

Looks after email and text messages to customers. Its main record is a **message**, which moves through: queued, sent, bounced.

- `src/routes.js`: the HTTP routes
- `src/messageService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
