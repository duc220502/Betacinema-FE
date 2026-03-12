export type ResponseObject<T> = {
  message: string;
  data: T | null;
};

export type ApiErrorResponse = {
  error: {
    code: string;
    message: string;
    meta?: {
      errors?: ValidationErrors;
      [key: string]: unknown;
    };
  };
  traceId?: string;
};

export type ValidationErrors = Record<string, string[]>;

export function isApiErrorResponse(x: unknown): x is ApiErrorResponse {
  if (typeof x !== "object" || x === null) return false;
  const obj = x as Record<string, unknown>;
  const err = obj["error"];
  if (typeof err !== "object" || err === null) return false;
  const e = err as Record<string, unknown>;
  return typeof e["code"] === "string" && typeof e["message"] === "string";
}

 

