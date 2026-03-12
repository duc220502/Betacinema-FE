import { useAuth } from "../../../../Features/auth/hooks/useAuth";


function HeaderUserMenuDropdown(){

    const { logout } = useAuth();

    return(<div
        className="
          absolute right-0 mt-2 w-44
          rounded-xl border border-slate-800/60
          bg-[#0F1115] shadow-2xl shadow-black/60
          overflow-hidden z-50
          
          opacity-0 invisible translate-y-1
          group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
          transition-opacity transition-visibility
          duration-150 ease-out
        "
      >
        <div className="py-2 flex flex-col text-sm text-slate-200">
          <button
            className="px-4 py-2 text-left hover:bg-white/10 transition"
          >
            Hồ sơ cá nhân
          </button>

          <div className="h-px bg-slate-700/40 my-1" />

          <button
            onClick={logout}
            className="px-4 py-2 text-left text-red-400 hover:bg-red-500/10 transition"
          >
            Đăng xuất
          </button>
        </div>
      </div>)
}

export default HeaderUserMenuDropdown;