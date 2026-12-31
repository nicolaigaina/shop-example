# shop-example

A made-up online shop for a video about code review. It isn't a real shop, so please don't use it for one.

Every part is its own service in `services/`, and they talk over a message bus (`shared/bus.js`). The page is in `web/`.

- Run the tests: `npm test`
- Try to log in: `node login.js anna@example.com blue-bike-42`
