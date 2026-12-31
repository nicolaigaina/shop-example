// HTTP routes of the reviews service. A route only reads the request and picks the answer; the rules are in reviewService.js.
export function routes(reviewService) {
  return [
    { method: 'GET', path: '/reviews', handle: async ({ query }) => ({ status: 200, body: await reviewService.list(query) }) },
    { method: 'GET', path: '/reviews/:id', handle: async ({ params }) => ({ status: 200, body: await reviewService.get(params.id) }) },
    { method: 'POST', path: '/reviews', handle: async ({ body }) => ({ status: 201, body: await reviewService.create(body) }) },
    {
      method: 'POST',
      path: '/reviews/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await reviewService.moveTo(params.id, body.state) }),
    },
  ];
}
