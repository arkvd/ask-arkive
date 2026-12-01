export class HttpError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = "HttpError";
    if ("captureStackTrace" in Error) {
      Error.captureStackTrace(this, HttpError);
    }
  }
}
