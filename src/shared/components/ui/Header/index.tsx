import { Link, NavLink } from "react-router-dom";
import { Logo } from "../Logo";
import { useAuth } from "../../../../Features/auth/hooks/useAuth.ts";
import HeaderAuthAction from "./HeaderAuthAction";
import HeaderUserMenu from "./HeaderUserMenu";
const navItems = [
  { to: "/", label: "Trang chủ" },
  { to: "/movies", label: "Phim" },
  { to: "/cinemas", label: "Rạp" },
  { to: "/showtimes", label: "Lịch chiếu" },
];

export const Header = () => {

  const { user } = useAuth();
  //const navigate = useNavigate();

  // const handleLogout = () => {
  //   logout();
  //   navigate("/login");
  // };

  console.log(user);
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex justify-center ">
      <div className="mt-3 flex h-16 w-full mx-auto max-w-7xl px-6 lg:px-10 items-center gap-6 rounded-3xl bg-black/45 text-sm shadow-lg shadow-black/40 backdrop-blur-md">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 mr-10">
          <Logo />
        </Link>

        {/* Nav */}
        <nav className="ml-4 flex flex-1 items-center gap-6 text-slate-100">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                "text-xl font-medium transition " +
                (isActive ? "text-white" : "text-slate-200/80 hover:text-white")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        {user ? <HeaderUserMenu/> : <HeaderAuthAction/>}
        
      </div>
    </header>
  );
};