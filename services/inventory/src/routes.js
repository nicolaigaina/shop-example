// HTTP routes of the inventory service. A route only reads the request and picks the answer; the rules are in stockItemService.js.
export function routes(stockItemService) {
  return [
    { method: 'GET', path: '/stockitems', handle: async ({ query }) => ({ status: 200, body: await stockItemService.list(query) }) },
    { method: 'GET', path: '/stockitems/:id', handle: async ({ params }) => ({ status: 200, body: await stockItemService.get(params.id) }) },
    { method: 'POST', path: '/stockitems', handle: async ({ body }) => ({ status: 201, body: await stockItemService.create(body) }) },
    {
      method: 'POST',
      path: '/stockitems/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await stockItemService.moveTo(params.id, body.state) }),
    },
  ];
}
