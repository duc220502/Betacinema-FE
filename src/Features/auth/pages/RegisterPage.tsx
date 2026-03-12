// src/features/auth/pages/RegisterPage.tsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGoogle,
  faFacebook,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import type { RegisterRequest } from "../type";
import { registerApi } from "../api/authApi";

function RegisterPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [numberPhone, setPhone] = useState("");              
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName || !email || !userName || !numberPhone || !password || !confirmPassword) {
      setError("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp");
      return;
    }

    try {
      setLoading(true);

      const payload: RegisterRequest = {
        fullName,
        email,
        userName,
        numberPhone,
        password,
      };

      const res = await registerApi(payload);
      console.log("REGISTER OK:", res);

      const pending = {
        userId: res.id,
        email: res.email,
        userName: res.userName
      };

      sessionStorage.setItem("pending_verify",JSON.stringify(pending));
      navigate("/me/verify");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Có lỗi xảy ra";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex items-center justify-center
        text-slate-100
        relative overflow-hidden
      "
      style={{
        background:
          "radial-gradient(circle at top, #16181d 0, #050608 55%, #010103 100%)",
      }}
    >
      {/* FRAME HEXAGON + BOX 4 GÓC */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-24 top-32 h-1/2 w-px bg-slate-800/40" />
        <div className="absolute right-24 top-32 h-1/2 w-px bg-slate-800/40" />
        <div className="absolute top-24 left-1/4 h-px w-1/2 bg-slate-800/40" />
        <div className="absolute bottom-24 left-1/4 h-px w-1/2 bg-slate-800/40" />

        <CornerBox className="left-10 top-40" />
        <CornerBox className="right-10 top-40" flipped />
        <CornerBox className="left-10 bottom-40" />
        <CornerBox className="right-10 bottom-40" flipped />
      </div>

      {/* CARD REGISTER */}
      <div className="relative w-full max-w-2xl px-4 py-8">
        <div
          className="
            mx-auto w-full
            rounded-[26px]
            bg-[#111317]/95
            border border-[#22252c]
            shadow-[0_40px_120px_rgba(0,0,0,0.9)]
            px-8 py-9
            space-y-7
          "
        >
          {/* logo + title */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-red-600 to-blue-100 shadow-lg shadow-blue-500/40">
              <span className="text-2xl font-semibold ">B</span>
            </div>
            <div className="text-center space-y-1">
              <h1 className="text-5xl font-semibold mb-3.5">
                Create Account
              </h1>
              <p className="text-xl text-slate-400">
                Already have an account?{" "}
                <Link to = "/me/login">
                    <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="text-2xl font-semibold text-blue-400 hover:text-blue-300"
                     >
                        Login
                    </button>
                </Link>
              </p>
            </div>
          </div>

          {/* FORM */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* grid 2 cột trên md, 1 cột trên mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* full name */}
              <div className="space-y-1.5 text-xs">
                <label className="block text-slate-300 text-xl mb-3">
                  Full name
                </label>
                <div className="flex items-center gap-2 rounded-[14px] bg-[#050608] border border-[#1f2228] px-3 py-4 focus-within:border-blue-500/80">
                  <span className="text-slate-500 text-xl px-1.5">👤</span>
                  <input
                    type="text"
                    className="w-full bg-transparent text-[13px] outline-none placeholder:text-slate-500"
                    placeholder="Nguyen Van A"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              </div>

              {/* email */}
              <div className="space-y-1.5 text-xs">
                <label className="block text-slate-300 text-xl mb-3">
                  Email
                </label>
                <div className="flex items-center gap-2 rounded-[14px] bg-[#050608] border border-[#1f2228] px-3 py-4 focus-within:border-blue-500/80">
                  <span className="text-slate-500 text-xl px-1.5">✉</span>
                  <input
                    type="email"
                    className="w-full bg-transparent text-[13px] outline-none placeholder:text-slate-500"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* user login */}
              <div className="space-y-1.5 text-xs">
                <label className="block text-slate-300 text-xl mb-3">
                  User Login
                </label>
                <div className="flex items-center gap-2 rounded-[14px] bg-[#050608] border border-[#1f2228] px-3 py-4 focus-within:border-blue-500/80">
                  <span className="text-slate-500 text-xl px-1.5">@</span>
                  <input
                    type="text"
                    className="w-full bg-transparent text-[13px] outline-none placeholder:text-slate-500"
                    placeholder="username"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                  />
                </div>
              </div>

              {/* phone */}
              <div className="space-y-1.5 text-xs">
                <label className="block text-slate-300 text-xl mb-3">
                  Phone
                </label>
                <div className="flex items-center gap-2 rounded-[14px] bg-[#050608] border border-[#1f2228] px-3 py-4 focus-within:border-blue-500/80">
                  <span className="text-slate-500 text-xl px-1.5">📞</span>
                  <input
                    type="tel"
                    className="w-full bg-transparent text-[13px] outline-none placeholder:text-slate-500"
                    placeholder="0987654321"
                    value={numberPhone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              {/* password */}
              <div className="space-y-1.5 text-xs">
                <label className="block text-slate-300 text-xl mb-3">
                  Password
                </label>
                <div className="flex items-center gap-2 rounded-[14px] bg-[#050608] border border-[#1f2228] px-3 py-4 focus-within:border-blue-500/80">
                  <span className="text-slate-500 text-xl px-1.5">🔒</span>
                  <input
                    type="password"
                    className="w-full bg-transparent text-[13px] outline-none placeholder:text-slate-500"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* confirm password */}
              <div className="space-y-1.5 text-xs">
                <label className="block text-slate-300 text-xl mb-3">
                  Confirm password
                </label>
                <div className="flex items-center gap-2 rounded-[14px] bg-[#050608] border border-[#1f2228] px-3 py-4 focus-within:border-blue-500/80">
                  <span className="text-slate-500 text-xl px-1.5">✅</span>
                  <input
                    type="password"
                    className="w-full bg-transparent text-[13px] outline-none placeholder:text-slate-500"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}

            {/* sign up button */}
            <button
              disabled={loading}
              type="submit"
              className="
                mt-2 w-full rounded-[14px]
                bg-[#1772ff]
                py-4.5 text-xl font-semibold
                shadow-[0_10px_40px_rgba(23,114,255,0.6)]
                hover:bg-[#2b7fff]
                transition
                disabled:opacity-60 disabled:cursor-not-allowed
              "
            >
              {loading ? "Đang tạo tài khoản..." : "Sign up"}
            </button>
          </form>

          {/* divider + social */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <div className="h-px flex-1 bg-[#1f2228]" />
              <span>or</span>
              <div className="h-px flex-1 bg-[#1f2228]" />
            </div>

            <div className="flex items-center justify-center gap-3">
              <SocialButton>
                <FontAwesomeIcon className="text-2xl" icon={faGoogle} />
              </SocialButton>
              <SocialButton>
                <FontAwesomeIcon className="text-2xl" icon={faFacebook} />
              </SocialButton>
              <SocialButton>
                <FontAwesomeIcon className="text-2xl" icon={faXTwitter} />
              </SocialButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type CornerBoxProps = {
  className?: string;
  flipped?: boolean;
};

const CornerBox = ({ className = "", flipped }: CornerBoxProps) => (
  <div className={`absolute ${className} flex items-center gap-2 opacity-70`}>
    <div
      className="
        h-7 w-16 rounded-[10px]
        bg-[#050608]
        border border-[#262a31]
        shadow-[0_0_18px_rgba(0,0,0,0.8)]
        relative overflow-hidden
      "
    >
      <div className="absolute inset-y-1 left-2 flex items-center gap-1">
        <span className="h-[3px] w-[3px] rounded-full bg-slate-500" />
        <span className="h-[3px] w-[3px] rounded-full bg-slate-700" />
        <span className="h-[3px] w-[3px] rounded-full bg-slate-900" />
      </div>
    </div>
    <div
      className={`
        h-px w-16 bg-slate-700/50
        ${flipped ? "order-first" : ""}
      `}
    />
  </div>
);

const SocialButton = ({ children }: { children: React.ReactNode }) => (
  <button
    type="button"
    className="
      flex h-9 w-20 items-center justify-center
      rounded-[14px]
      bg-[#181b22]
      border border-[#252932]
      text-2xl text-slate-200
      hover:bg-[#20232b]
      transition
    "
  >
    {children}
  </button>
);

export default RegisterPage;
