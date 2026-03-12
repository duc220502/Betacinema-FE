import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function OAuthCallbackPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  const token = useMemo(() => params.get("token"), [params]);
  const requiresLinking = useMemo(
    () => params.get("requiresLinking") === "1" || params.get("requiresLinking") === "true",
    [params]
  );
  const linkingToken = useMemo(() => params.get("linkingToken") || "", [params]);
  const email = useMemo(() => params.get("email") || "", [params]);
  const provider = useMemo(() => params.get("provider") || "google", [params]);

  useEffect(() => {
    if (token) {
      (async () => {
        try {
          localStorage.setItem("access_token", token);
          await login(token);

          const url = new URL(window.location.href);
          url.searchParams.delete("token");
          window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);

          navigate("/", { replace: true });
        } catch {
          localStorage.removeItem("access_token");
          navigate("/me/login", { replace: true });
        }
      })();
      return;
    }

    if (requiresLinking) {
      if (!linkingToken) {
        navigate("/me/login", { replace: true });
        return;
      }

      sessionStorage.setItem(
        "pending_link",
        JSON.stringify({
          linkingToken,
          email,
          provider,
          returnUrl: "/",
        })
      );

      navigate("/me/verify-link-otp", { replace: true });
      return;
    }

    navigate("/me/login", { replace: true });
  }, [token, requiresLinking, linkingToken, email, provider, login, navigate]);

  if (token) {
    return <div className="p-6 text-slate-200">Đang hoàn tất đăng nhập Google...</div>;
  }

  if (requiresLinking) {
    return <div className="p-6 text-slate-200">Đang chuyển sang xác thực OTP để liên kết tài khoản...</div>;
  }

  return <div className="p-6 text-red-400">Không nhận được dữ liệu đăng nhập từ Google.</div>;
}