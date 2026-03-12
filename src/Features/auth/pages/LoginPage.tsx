import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle ,faFacebook ,faXTwitter} from '@fortawesome/free-brands-svg-icons';
import {loginApi} from "../api/authApi.ts";
import  {useAuth} from "../hooks/useAuth.ts"
import { Link } from "react-router-dom";
import {API_BASE_URL} from "../../../shared/Constants"

function LoginPage() {


  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Vui lòng nhập đầy đủ email và mật khẩu");
      return;
    }

    try {
      setLoading(true);

      const { accessToken } = await loginApi({
        userLogin: email,
        password,
      });

      await login(accessToken); // -> set user + token vào context

      navigate("/");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Có lỗi xảy ra";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };


  const handleGoogleLogin =  () => {

     const returnUrl = `${window.location.origin}/oauth-callback`;
    window.location.href =
    `${API_BASE_URL}api/auth/google/login?returnUrl=${encodeURIComponent(returnUrl)}`;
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
      {/* TOP-LEFT */}
      <div className="pointer-events-none absolute inset-0">
        {/* khung đường kẻ mảnh */}
        <div className="absolute left-24 top-32 h-1/2 w-px bg-slate-800/40" />
        <div className="absolute right-24 top-32 h-1/2 w-px bg-slate-800/40" />
        <div className="absolute top-24 left-1/4 h-px w-1/2 bg-slate-800/40" />
        <div className="absolute bottom-24 left-1/4 h-px w-1/2 bg-slate-800/40" />

        {/* 4 box góc */}
        <CornerBox className="left-10 top-40" />
        <CornerBox className="right-10 top-40" flipped />
        <CornerBox className="left-10 bottom-40" />
        <CornerBox className="right-10 bottom-40" flipped />
      </div>

      {/* CARD LOGIN */}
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
              <h1 className="text-5xl font-semibold mb-3.5">Welcome Back</h1>
              <p className="text-xl text-slate-400">
                Don&apos;t have an account yet?{" "}
                <Link to = "/me/register">
                  <button
                  type="button"
                  className="text-2xl font-semibold text-blue-400 hover:text-blue-300"
                  >
                    Sign up
                  </button>
                </Link>
              </p>
            </div>
          </div>

          {/* FORM */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* email */}
            <div className="space-y-1.5 text-xs">
              <label className="block text-slate-300 text-xl mb-3">User Login</label>
              <div className="flex items-center gap-2 rounded-[14px] bg-[#050608] border border-[#1f2228] px-3 py-4 focus-within:border-blue-500/80">
                <span className="text-slate-500 text-xl px-1.5">✉</span>
                <input
                  type="text"
                  className="w-full bg-transparent text-[13px] outline-none placeholder:text-slate-500"
                  placeholder="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

             


            {/* password */}
            <div className="space-y-1.5 text-xs">
              <label className="block text-slate-300 text-xl mb-3">Password</label>
              <div className="flex items-center gap-2 rounded-[14px] bg-[#050608] border border-[#1f2228] px-3 py-4 focus-within:border-blue-500/80">
                <span className="text-slate-500 text-xl px-1.5">🔒</span>
                <input
                  type="password"
                  className="w-full bg-transparent text-[13px] outline-none placeholder:text-slate-500 "
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && <p className="text-red-400 text-sm mt-2">{error}</p>}

            {/* login button */}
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
              "
            >
              {loading ? "Đang đăng nhập..." : "Login"}
            </button>
          </form>

          {/* divider */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <div className="h-px flex-1 bg-[#1f2228]" />
              <span>or</span>
              <div className="h-px flex-1 bg-[#1f2228]" />
            </div>

            {/* social row */}
            <div className="flex items-center justify-center gap-3">
              <SocialButton onClick={handleGoogleLogin}><FontAwesomeIcon className="text-2xl" icon={faGoogle} /></SocialButton>
              <SocialButton><FontAwesomeIcon className="text-2xl"  icon={faFacebook} /></SocialButton>
              <SocialButton><FontAwesomeIcon className="text-2xl"  icon={faXTwitter} /></SocialButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  
  );
};

type CornerBoxProps = {
  className?: string;
  flipped?: boolean;
};

const CornerBox = ({ className = "", flipped }: CornerBoxProps) => (
  <div
    className={`absolute ${className} flex items-center gap-2 opacity-70`}
  >
    <div
      className={`
        h-7 w-16 rounded-[10px]
        bg-[#050608]
        border border-[#262a31]
        shadow-[0_0_18px_rgba(0,0,0,0.8)]
        relative overflow-hidden
      `}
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

type SocialButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};


const SocialButton = ({ children, ...props }: SocialButtonProps) => (
  <button
    type="button"
     {...props}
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

export default LoginPage;

