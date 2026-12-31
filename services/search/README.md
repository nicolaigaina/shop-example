# search

Looks after finding products by words. Its main record is a **searchEntry**, which moves through: indexed, stale.

- `src/routes.js`: the HTTP routes
- `src/searchEntryService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
