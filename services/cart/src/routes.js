// HTTP routes of the cart service. A route only reads the request and picks the answer; the rules are in cartService.js.
export function routes(cartService) {
  return [
    { method: 'GET', path: '/carts', handle: async ({ query }) => ({ status: 200, body: await cartService.list(query) }) },
    { method: 'GET', path: '/carts/:id', handle: async ({ params }) => ({ status: 200, body: await cartService.get(params.id) }) },
    { method: 'POST', path: '/carts', handle: async ({ body }) => ({ status: 201, body: await cartService.create(body) }) },
    {
      method: 'POST',
      path: '/carts/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await cartService.moveTo(params.id, body.state) }),
    },
  ];
}
