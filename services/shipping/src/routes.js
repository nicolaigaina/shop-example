// HTTP routes of the shipping service. A route only reads the request and picks the answer; the rules are in parcelService.js.
export function routes(parcelService) {
  return [
    { method: 'GET', path: '/parcels', handle: async ({ query }) => ({ status: 200, body: await parcelService.list(query) }) },
    { method: 'GET', path: '/parcels/:id', handle: async ({ params }) => ({ status: 200, body: await parcelService.get(params.id) }) },
    { method: 'POST', path: '/parcels', handle: async ({ body }) => ({ status: 201, body: await parcelService.create(body) }) },
    {
      method: 'POST',
      path: '/parcels/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await parcelService.moveTo(params.id, body.state) }),
    },
  ];
}
