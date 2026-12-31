# shipping

Looks after parcels and their labels. Its main record is a **parcel**, which moves through: label, handedOver, inTransit, arrived.

- `src/routes.js`: the HTTP routes
- `src/parcelService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
