// The message bus all services share. In production this is a queue; here it calls the listeners directly.
export function createBus() {
  const listeners = new Map();
  const sent = [];
  return {
    subscribe(topic, listener) {
      listeners.set(topic, [...(listeners.get(topic) ?? []), listener]);
    },
    async publish(topic, message) {
      sent.push({ topic, message });
      for (const listener of listeners.get(topic) ?? []) await listener(message);
    },
    sent,
  };
}
