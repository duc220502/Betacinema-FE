import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { confirmExternalLinkOtpApi, resendExternalLinkOtpApi } from "../api/authApi";
import { useAuth } from "../hooks/useAuth";

type PendingLink = {
  linkingToken: string;
  email?: string;
  provider?: string;
  returnUrl?: string;
};

function maskEmail(email?: string) {
  if (!email) return "";
  const [name, domain] = email.split("@");
  if (!domain) return email;
  if (name.length <= 2) return `${name[0]}*@${domain}`;
  return `${name.slice(0, 2)}${"*".repeat(Math.max(1, name.length - 2))}@${domain}`;
}

function VerifyLinkOtpPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const pendingJson = sessionStorage.getItem("pending_link");
  const pending: PendingLink | null = pendingJson ? JSON.parse(pendingJson) : null;

  const identity = useMemo(() => pending?.email ?? "", [pending?.email]);

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (!pending?.linkingToken) {
      setError("Phiên liên kết không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập Google lại.");
      return;
    }

    if (!code.trim()) {
      setError("Vui lòng nhập mã OTP.");
      return;
    }

    try {
      setLoading(true);

      const { accessToken } = await confirmExternalLinkOtpApi({
        linkingToken: pending.linkingToken,
        otp: code.trim(),
      });

      await login(accessToken);
      sessionStorage.removeItem("pending_link");

      setInfo("Liên kết tài khoản thành công.");
      setTimeout(() => navigate(pending.returnUrl ?? "/", { replace: true }), 400);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Có lỗi xảy ra khi xác thực OTP";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError(null);
    setInfo(null);

    if (!pending?.linkingToken) {
      setError("Phiên liên kết không hợp lệ hoặc đã hết hạn.");
      return;
    }

    try {
      setResending(true);
      const message = await resendExternalLinkOtpApi({
        linkingToken: pending.linkingToken,
      });
      setCode("");
      setInfo(message || "Đã gửi lại OTP , vui lòng kiếm tra Email.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Có lỗi xảy ra khi gửi lại OTP";
      setError(msg);
    } finally {
      setResending(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center text-slate-100 relative overflow-hidden"
      style={{
        background: "radial-gradient(circle at top, #16181d 0, #050608 55%, #010103 100%)",
      }}
    >
      <div className="relative w-full max-w-xl px-4 py-8">
        <div className="mx-auto w-full rounded-[26px] bg-[#111317]/95 border border-[#22252c] shadow-[0_40px_120px_rgba(0,0,0,0.9)] px-8 py-9 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-semibold">Link your account</h1>
            <p className="text-slate-400">
              Nhập mã OTP đã gửi tới{" "}
              <span className="text-slate-200 font-semibold">{maskEmail(identity) || "email của bạn"}</span>{" "}
              để liên kết tài khoản.
            </p>
          </div>

          <form onSubmit={handleVerify} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-slate-300 text-lg">OTP code</label>
              <div className="flex items-center gap-2 rounded-[14px] bg-[#050608] border border-[#1f2228] px-3 py-4 focus-within:border-blue-500/80">
                <span className="text-slate-500 text-xl px-1.5">🔢</span>
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  inputMode="numeric"
                  className="w-full bg-transparent text-[15px] outline-none placeholder:text-slate-500 tracking-[0.3em]"
                  placeholder="123456"
                />
              </div>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}
            {info && <p className="text-emerald-300 text-sm">{info}</p>}

            <button
              disabled={loading}
              type="submit"
              className="w-full rounded-[14px] bg-[#1772ff] py-4 text-lg font-semibold shadow-[0_10px_40px_rgba(23,114,255,0.6)] hover:bg-[#2b7fff] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Đang xác thực..." : "Xác nhận và đăng nhập"}
            </button>

            <button
              type="button"
              disabled={resending}
              onClick={handleResend}
              className="w-full rounded-[14px] bg-white/5 py-3 text-sm font-semibold border border-white/10 hover:bg-white/10 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {resending ? "Đang gửi lại..." : "Gửi lại OTP"}
            </button>

            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem("pending_link");
                navigate("/me/login", { replace: true });
              }}
              className="w-full rounded-[14px] bg-transparent py-3 text-sm font-semibold border border-white/10 hover:bg-white/5 transition"
            >
              Quay lại đăng nhập
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default VerifyLinkOtpPage;