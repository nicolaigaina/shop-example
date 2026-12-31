// HTTP routes of the catalog service. A route only reads the request and picks the answer; the rules are in productService.js.
export function routes(productService) {
  return [
    { method: 'GET', path: '/products', handle: async ({ query }) => ({ status: 200, body: await productService.list(query) }) },
    { method: 'GET', path: '/products/:id', handle: async ({ params }) => ({ status: 200, body: await productService.get(params.id) }) },
    { method: 'POST', path: '/products', handle: async ({ body }) => ({ status: 201, body: await productService.create(body) }) },
    {
      method: 'POST',
      path: '/products/:id/state',
      handle: async ({ params, body }) => ({ status: 200, body: await productService.moveTo(params.id, body.state) }),
    },
  ];
}
