import { Request, Response, NextFunction } from "express";
type Handler = (req: Request, res: Response, next: NextFunction) => unknown;
export default function autoCatch(
  handlers: Record<string, Handler>
): Record<string, Handler> {
  return Object.fromEntries(
    Object.entries(handlers).map(([name, handler]) => [
      name,
      (req: Request, res: Response, next: NextFunction) =>
        Promise.resolve()
          .then(() => handler(req, res, next))
          .catch(next),
    ])
  );
}
