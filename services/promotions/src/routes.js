// HTTP routes of the promotions service. A route only reads the request and picks the answer; the rules are in couponService.js.
export function routes(couponService) {
  return [
    { method: 'GET', path: '/coupons', handle: async ({ query }) => ({ status: 200, body: await couponService.list(query) }) },
    { method: 'GET', path: '/coupons/:id', handle: async ({ params }) => ({ status: 200, body: await couponService.get(params.id) }) },
    { method: 'POST', path: '/coupons', handle: async ({ body }) => ({ status: 201, body: await couponService.create(body) }) },
    {
      method: 'POST',
      path: '/coupons/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await couponService.moveTo(params.id, body.state) }),
    },
  ];
}
