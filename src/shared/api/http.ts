import type {ResponseObject, ValidationErrors} from "../../types/api";
import { isApiErrorResponse } from "../../types/api";
import { ApiError, ApiValidationError } from "./errors";

type ErrorInfo = {
  status: number;
  url?: string;
  method: string;
  fallbackMessage: string;
  payload: unknown;

  code?: string;
  traceId?: string;
  errors?: ValidationErrors;
};

type HttpJsonOptions = {
  errorMessage?: string;
  onError?: (info: ErrorInfo) => void; 
};

async function readJsonSafe(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

function throwApiError(payload: unknown, fallbackMessage: string): never {
  if (isApiErrorResponse(payload)) {
    const traceId = payload.traceId;
    const code = payload.error.code;

    const errors = payload.error.meta?.errors;
    if (errors && typeof errors === "object") {
      // lấy message đầu tiên để hiển thị gọn
      const firstKey = Object.keys(errors)[0];
      const firstMsg = errors[firstKey]?.[0] ?? payload.error.message ?? fallbackMessage;
      throw new ApiValidationError(firstMsg, errors as ValidationErrors, { code, traceId });
    }

    throw new ApiError(payload.error.message ?? fallbackMessage, { code, traceId });
  }

  throw new ApiError(fallbackMessage);
}

export async function httpJson<TData>(
  input: RequestInfo,
  init?: RequestInit,
  opts?: HttpJsonOptions
): Promise<ResponseObject<TData>> {
  const res = await fetch(input, init);
  const payload = await readJsonSafe(res);

  if (!res.ok) {
    const url = typeof input === "string" ? input : undefined;
    const method = init?.method ?? "GET";
    const fallbackMessage = opts?.errorMessage ?? "Request failed";

    const info: ErrorInfo = {
      status: res.status,
      url,
      method,
      fallbackMessage,
      payload,
    };

    // nếu payload đúng shape backend (ApiErrorResponse) -> bóc thêm dữ liệu
    if (isApiErrorResponse(payload)) {
      info.code = payload.error.code;
      info.traceId = payload.traceId;
      info.errors = payload.error.meta?.errors;
    }
    
    opts?.onError?.(info);

    throwApiError(payload, fallbackMessage);
  }

  // success: backend bạn trả { message, data }
  return payload as ResponseObject<TData>;
}