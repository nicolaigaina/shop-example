// Errors the search service can answer with. `status` is the HTTP status the route sends back.
export class SearchEntryError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'SearchEntryError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new SearchEntryError(`No searchEntry with id ${id}`, 404, { id });
export const invalid = (problems) => new SearchEntryError('Invalid searchEntry', 422, { problems });
export const wrongState = (from, to) =>
  new SearchEntryError(`A searchEntry can't go from ${from} to ${to}`, 409, { from, to });
