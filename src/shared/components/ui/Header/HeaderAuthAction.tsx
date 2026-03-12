import { Link } from "react-router-dom";
function HeaderAuthAction(){
    return <div className="flex items-center gap-2 ">
          <Link to="/me/login" >
            <button className="rounded-2xl bg-white/10 px-4 py-1.5 text-xl font-medium text-slate-50 hover:bg-white/20">
              Đăng nhập
            </button>
          </Link>
          
          <Link to= "/me/register">
            <button className="rounded-2xl bg-primary px-4 py-1.5 text-xl font-semibold text-white hover:bg-primary-soft">
              Đăng ký
            </button>
          </Link>
        </div>
}

export default HeaderAuthAction;