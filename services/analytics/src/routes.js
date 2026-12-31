// HTTP routes of the analytics service. A route only reads the request and picks the answer; the rules are in eventService.js.
export function routes(eventService) {
  return [
    { method: 'GET', path: '/events', handle: async ({ query }) => ({ status: 200, body: await eventService.list(query) }) },
    { method: 'GET', path: '/events/:id', handle: async ({ params }) => ({ status: 200, body: await eventService.get(params.id) }) },
    { method: 'POST', path: '/events', handle: async ({ body }) => ({ status: 201, body: await eventService.create(body) }) },
    {
      method: 'POST',
      path: '/events/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await eventService.moveTo(params.id, body.state) }),
    },
  ];
}
