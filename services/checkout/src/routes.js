// HTTP routes of the checkout service. A route only reads the request and picks the answer; the rules are in checkoutService.js.
export function routes(checkoutService) {
  return [
    { method: 'GET', path: '/checkouts', handle: async ({ query }) => ({ status: 200, body: await checkoutService.list(query) }) },
    { method: 'GET', path: '/checkouts/:id', handle: async ({ params }) => ({ status: 200, body: await checkoutService.get(params.id) }) },
    { method: 'POST', path: '/checkouts', handle: async ({ body }) => ({ status: 201, body: await checkoutService.create(body) }) },
    {
      method: 'POST',
      path: '/checkouts/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await checkoutService.moveTo(params.id, body.state) }),
    },
  ];
}
