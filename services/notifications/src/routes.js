// HTTP routes of the notifications service. A route only reads the request and picks the answer; the rules are in messageService.js.
export function routes(messageService) {
  return [
    { method: 'GET', path: '/messages', handle: async ({ query }) => ({ status: 200, body: await messageService.list(query) }) },
    { method: 'GET', path: '/messages/:id', handle: async ({ params }) => ({ status: 200, body: await messageService.get(params.id) }) },
    { method: 'POST', path: '/messages', handle: async ({ body }) => ({ status: 201, body: await messageService.create(body) }) },
    {
      method: 'POST',
      path: '/messages/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await messageService.moveTo(params.id, body.state) }),
    },
  ];
}
