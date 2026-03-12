import { faBell, faCartArrowDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import HeaderUserMenuDropdown from "./HeaderUserMenuDropdown"

function HeaderUserMenu({ avatarUrl = "",notificationCount = 0,}){


    console.log("re-render");
     return (
    <div className="flex items-center gap-6">
      {/* Mail icon */}
      <button
        type="button"
        className="
          relative flex h-9 w-9 items-center justify-center
          rounded-full bg-white/5 text-slate-300 
          hover:bg-white/10 transition
        "
      >
        <FontAwesomeIcon className="text-3xl" icon={faCartArrowDown} />
        
      </button>

      {/* Bell icon */}
      <button
        type="button"
        className="
          relative flex h-9 w-9 items-center justify-center
          rounded-full bg-white/5 text-slate-300
          hover:bg-white/10 transition
        "
      >
        <FontAwesomeIcon className="text-3xl" icon={faBell} />

        {notificationCount > 0 && (
          <span
            className="
              absolute -top-1 -right-1
              flex h-4 min-w-4 items-center justify-center
              rounded-full bg-red-500 px-1
              text-[10px] font-semibold text-amber-200
              shadow-[0_0_0_2px_rgba(3,6,23,1)]
              outline-0
            "
          >
            {notificationCount}
          </span>
        )}
        
      </button>

      {/* Avatar + badge */}
    <div
       className="relative group"
    >
        <button
        type="button"
        className="
          relative h-11 w-11 rounded-full
          border border-white/10
          overflow-hidden
          shadow-[0_0_0_1px_rgba(255,255,255,0.08)]
          transition
        "
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="User avatar"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-linear-to-tr from-orange-500 to-pink-500 flex items-center justify-center text-sm font-semibold">
            U
          </div>
        )}

        
      </button>

      <HeaderUserMenuDropdown/>
    </div>
    </div>
  );
}

export default HeaderUserMenu;