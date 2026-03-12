import type {ValidationErrors} from "../../types/api";


export class ApiError extends Error {
  public readonly code?: string;
  public readonly traceId?: string;

  constructor(message: string, opts?: { code?: string; traceId?: string }) {
    super(message);
    this.name = "ApiError";
    this.code = opts?.code;
    this.traceId = opts?.traceId;
  }
}

export class ApiValidationError extends ApiError {
  public readonly errors: ValidationErrors;

  constructor(message: string, errors: ValidationErrors, opts?: { code?: string; traceId?: string }) {
    super(message, opts);
    this.name = "ApiValidationError";
    this.errors = errors;
  }
}