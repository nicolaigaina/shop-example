// HTTP routes of the orders service. A route only reads the request and picks the answer; the rules are in orderService.js.
export function routes(orderService) {
  return [
    { method: 'GET', path: '/orders', handle: async ({ query }) => ({ status: 200, body: await orderService.list(query) }) },
    { method: 'GET', path: '/orders/:id', handle: async ({ params }) => ({ status: 200, body: await orderService.get(params.id) }) },
    { method: 'POST', path: '/orders', handle: async ({ body }) => ({ status: 201, body: await orderService.create(body) }) },
    {
      method: 'POST',
      path: '/orders/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await orderService.moveTo(params.id, body.state) }),
    },
  ];
}
