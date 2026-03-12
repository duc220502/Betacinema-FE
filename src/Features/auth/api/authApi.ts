// src/auth/api/authApi.ts
import type { LoginRequest, DataResponseToken,AuthUser , RegisterRequest, VerifyAccountRequest, ResendOtpRequest, DataResponseUser, ConfirmExternalLinkRequest,ResendExternalLinkOtpRequest} from "../type";
import type {ResponseObject, ValidationErrors} from "../../../types/api.ts"
import {API_BASE_URL} from "../../../shared/Constants"
 // chỉnh theo backend của bạn

// export async function loginApi(payload: LoginRequest): Promise<ResponseObject<DataResponseToken>> {
//   const res = await fetch(`${API_BASE_URL}api/auth/login`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(payload),
//   });

//   console.log( await res.json());

//   if (!res.ok) {
//     let msg = "Đăng nhập thất bại";
//     try {
//       const errBody = await res.json();
//       if (errBody?.message) msg = errBody.message;
//     } catch {
//         throw new Error(msg);
//     }
    
//   }



//   return res.json();
// }

export async function loginApi(payload: LoginRequest): Promise<DataResponseToken> {
  const res = await fetch(`${API_BASE_URL}api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = (await res.json()) as ResponseObject<DataResponseToken | ValidationErrors | null>;

  console.log("STATUS:", res.status);
  console.log("BODY:", json);

  // Nếu HTTP không 2xx
  if (!res.ok) {
    // lỗi validate: data là object errors { field: [msg] }
    if (json.data && typeof json.data === "object" && !("accessToken" in json.data)) {
      const errors = json.data as ValidationErrors;
      const firstKey = Object.keys(errors)[0];
      const firstMsg = errors[firstKey]?.[0] ?? json.message;

      console.log(firstMsg);
      throw new Error("Dữ liệu không hợp lệ");
    }

    // lỗi khác (exception)
    console.log(json.message)
    throw new Error( "Đăng nhập thất bại");
  }

  // Thành công: data phải là token
  if (!json.data || !("accessToken" in json.data)) {
    throw new Error("Không nhận được token từ server");
  }

  return json.data as DataResponseToken;
}

export async function registerApi(payload: RegisterRequest): Promise<DataResponseUser> {
  const res = await fetch(`${API_BASE_URL}api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  console.log(payload)
  console.log(res);

  const json = (await res.json()) as ResponseObject<DataResponseUser | ValidationErrors | null>;

  console.log("REGISTER STATUS:", res.status);
  console.log("REGISTER BODY:", json);

  if (!res.ok) {
    // validate errors
    if (json.data && typeof json.data === "object" && !("id" in json.data)) {
      const errors = json.data as ValidationErrors;
      const firstKey = Object.keys(errors)[0];
      const firstMsg = errors[firstKey]?.[0];

      throw new Error(firstMsg || json.message || "Dữ liệu không hợp lệ");
    }

    throw new Error(json.message || "Đăng ký thất bại");
  }

  if (!json.data || !("id" in json.data)) {
    throw new Error("Server không trả về dữ liệu user");
  }

  return json.data as DataResponseUser;
}


export async function verifyAccountApi(payload: VerifyAccountRequest): Promise<string> {
  const res = await fetch(`${API_BASE_URL}api/auth/email-verifications`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = (await res.json()) as ResponseObject<ValidationErrors | null>;

  if (!res.ok) {
    if (json.data && typeof json.data === "object") {
      const errors = json.data as ValidationErrors;
      const firstKey = Object.keys(errors)[0];
      const firstMsg = errors[firstKey]?.[0];
      throw new Error(firstMsg || json.message || "Xác thực thất bại");
    }
    throw new Error(json.message || "Xác thực thất bại");
  }

  return json.message || "Xác thực thành công";
}

export async function resendOtpApi(payload: ResendOtpRequest): Promise<string> {
  const res = await fetch(`${API_BASE_URL}api/auth/resend-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = (await res.json()) as ResponseObject<ValidationErrors | null>;

  if (!res.ok) throw new Error(json.message || "Gửi lại mã thất bại");
  return json.message || "Đã gửi lại mã";
}


export async function getCurrentUser(
  accessToken: string
): Promise<AuthUser> {
  const res = await fetch(`${API_BASE_URL}api/Users/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const json = (await res.json()) as ResponseObject<AuthUser | null>;

  console.log("ME STATUS:", res.status);
  console.log("ME BODY:", json);

  if (!res.ok) {
    // thường là 401 / 403
    throw new Error(json.message || "Không thể lấy thông tin người dùng");
  }

  if (!json.data) {
    throw new Error("Dữ liệu user trống");
  }

  return json.data;
}


export async function confirmExternalLinkOtpApi(
  payload: ConfirmExternalLinkRequest
): Promise<DataResponseToken> {
  const res = await fetch(`${API_BASE_URL}api/auth/external/confirm-link`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = (await res.json()) as ResponseObject<DataResponseToken | ValidationErrors | null>;

  if (!res.ok) {
    if (json.data && typeof json.data === "object" && !("accessToken" in json.data)) {
      throw new Error(getFirstValidationMessage(json.data as ValidationErrors, json.message || "Xác thực OTP thất bại"));
    }
    throw new Error(json.message || "Xác thực OTP thất bại");
  }

  if (!json.data || !("accessToken" in json.data)) {
    throw new Error("Không nhận được token từ server");
  }

  return json.data as DataResponseToken;
}

export async function resendExternalLinkOtpApi(
  payload: ResendExternalLinkOtpRequest
): Promise<string> {
  const res = await fetch(`${API_BASE_URL}api/auth/external/resend-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = (await res.json()) as ResponseObject<ValidationErrors | null>;

  if (!res.ok) {
    if (json.data && typeof json.data === "object") {
      throw new Error(getFirstValidationMessage(json.data as ValidationErrors, json.message || "Gửi lại OTP thất bại"));
    }
    throw new Error(json.message || "Gửi lại OTP thất bại");
  }

  return json.message || "Đã gửi lại OTP";
}

function getFirstValidationMessage(
  data: ValidationErrors | null | undefined,
  fallback: string
): string {
  if (!data || typeof data !== "object") return fallback;

  const firstKey = Object.keys(data)[0];
  if (!firstKey) return fallback;

  return data[firstKey]?.[0] ?? fallback;
}