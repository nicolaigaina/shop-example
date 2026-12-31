# promotions

Looks after coupons and sales. Its main record is a **coupon**, which moves through: planned, active, ended.

- `src/routes.js`: the HTTP routes
- `src/couponService.js`: the rules
- `src/repository.js`: where records are kept
- `src/events.js`: what it tells the other services
