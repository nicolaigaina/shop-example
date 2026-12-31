// Errors the support service can answer with. `status` is the HTTP status the route sends back.
export class TicketError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'TicketError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new TicketError(`No ticket with id ${id}`, 404, { id });
export const invalid = (problems) => new TicketError('Invalid ticket', 422, { problems });
export const wrongState = (from, to) =>
  new TicketError(`A ticket can't go from ${from} to ${to}`, 409, { from, to });
