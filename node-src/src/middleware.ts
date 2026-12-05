import { Request, Response, NextFunction } from "express";
export function cors(req: Request, res: Response, next: NextFunction): void {
  res.setHeader("Access-Control-Allow-Origin", req.headers.origin || "*");
  res.vary("Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Accept");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  next();
}
export function notFound(req: Request, res: Response): void {
  res.status(404).json({ error: "Not Found" });
}
export function handleError(
  err: Error & { status?: number },
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (res.headersSent) return next(err);
  const status = ["ValidationError", "CastError"].includes(err.name)
    ? 400
    : err.status || 500;
  if (status === 500) console.error(err);
  res
    .status(status)
    .json({ error: status === 500 ? "Internal Error Occurred" : err.message });
}
