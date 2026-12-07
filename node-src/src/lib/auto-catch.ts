
import { RequestHandler } from 'express';

export default function autoCatch<T extends Record<string, RequestHandler>>(
  handlers: T
): T {
  const wrapped = {} as T;

  for (const key of Object.keys(handlers) as Array<keyof T>) {
    const handler: RequestHandler = (req, res, next) => {
      Promise.resolve()
        .then(() => handlers[key](req, res, next))
        .catch(next);
    };

    wrapped[key] = handler as T[typeof key];
  }

  return wrapped;
}
