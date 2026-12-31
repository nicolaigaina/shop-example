// Errors the analytics service can answer with. `status` is the HTTP status the route sends back.
export class EventError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'EventError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new EventError(`No event with id ${id}`, 404, { id });
export const invalid = (problems) => new EventError('Invalid event', 422, { problems });
export const wrongState = (from, to) =>
  new EventError(`A event can't go from ${from} to ${to}`, 409, { from, to });
