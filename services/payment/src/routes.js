// HTTP routes of the payment service. A route only reads the request and picks the answer; the rules are in chargeService.js.
export function routes(chargeService) {
  return [
    { method: 'GET', path: '/charges', handle: async ({ query }) => ({ status: 200, body: await chargeService.list(query) }) },
    { method: 'GET', path: '/charges/:id', handle: async ({ params }) => ({ status: 200, body: await chargeService.get(params.id) }) },
    { method: 'POST', path: '/charges', handle: async ({ body }) => ({ status: 201, body: await chargeService.create(body) }) },
    {
      method: 'POST',
      path: '/charges/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await chargeService.moveTo(params.id, body.state) }),
    },
  ];
}
