// HTTP routes of the accounts service. A route only reads the request and picks the answer; the rules are in customerService.js.
export function routes(customerService) {
  return [
    { method: 'GET', path: '/customers', handle: async ({ query }) => ({ status: 200, body: await customerService.list(query) }) },
    { method: 'GET', path: '/customers/:id', handle: async ({ params }) => ({ status: 200, body: await customerService.get(params.id) }) },
    { method: 'POST', path: '/customers', handle: async ({ body }) => ({ status: 201, body: await customerService.create(body) }) },
    {
      method: 'POST',
      path: '/customers/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await customerService.moveTo(params.id, body.state) }),
    },
  ];
}
