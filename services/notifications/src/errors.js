// Errors the notifications service can answer with. `status` is the HTTP status the route sends back.
export class MessageError extends Error {
  constructor(message, status = 400, details = {}) {
    super(message);
    this.name = 'MessageError';
    this.status = status;
    this.details = details;
  }
}

export const notFound = (id) => new MessageError(`No message with id ${id}`, 404, { id });
export const invalid = (problems) => new MessageError('Invalid message', 422, { problems });
export const wrongState = (from, to) =>
  new MessageError(`A message can't go from ${from} to ${to}`, 409, { from, to });
