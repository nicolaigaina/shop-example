// HTTP routes of the search service. A route only reads the request and picks the answer; the rules are in searchEntryService.js.
export function routes(searchEntryService) {
  return [
    { method: 'GET', path: '/searchentries', handle: async ({ query }) => ({ status: 200, body: await searchEntryService.list(query) }) },
    { method: 'GET', path: '/searchentries/:id', handle: async ({ params }) => ({ status: 200, body: await searchEntryService.get(params.id) }) },
    { method: 'POST', path: '/searchentries', handle: async ({ body }) => ({ status: 201, body: await searchEntryService.create(body) }) },
    {
      method: 'POST',
      path: '/searchentries/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await searchEntryService.moveTo(params.id, body.state) }),
    },
  ];
}
