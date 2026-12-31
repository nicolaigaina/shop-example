// HTTP routes of the support service. A route only reads the request and picks the answer; the rules are in ticketService.js.
export function routes(ticketService) {
  return [
    { method: 'GET', path: '/tickets', handle: async ({ query }) => ({ status: 200, body: await ticketService.list(query) }) },
    { method: 'GET', path: '/tickets/:id', handle: async ({ params }) => ({ status: 200, body: await ticketService.get(params.id) }) },
    { method: 'POST', path: '/tickets', handle: async ({ body }) => ({ status: 201, body: await ticketService.create(body) }) },
    {
      method: 'POST',
      path: '/tickets/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await ticketService.moveTo(params.id, body.state) }),
    },
  ];
}
