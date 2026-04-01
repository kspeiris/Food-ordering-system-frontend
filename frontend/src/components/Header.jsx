import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Header() {
  const { cartCount } = useCart();
  const { currentUser, isAdmin, switchRole } = useAuth();
  const location = useLocation();
  const adminArea = location.pathname.startsWith("/admin") || isAdmin;
  const links = adminArea
    ? [["/admin", "Dashboard"], ["/admin/foods", "Food"], ["/admin/orders", "Orders"]]
    : [["/", "Home"], ["/menu", "Browse"], ["/orders", "Orders"], ["/profile", "Profile"]];

  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[94px] w-[min(1280px,calc(100%-2rem))] items-center justify-between gap-6 lg:min-h-[102px]">
        <Link className="flex shrink-0 items-center justify-start text-kinetic-800 lg:mr-6" to="/">
          <span className="flex h-[76px] w-[210px] items-center justify-start lg:h-[84px] lg:w-[232px]">
            <img
              alt="KaemaHub logo"
              className="h-full w-full object-contain object-left"
              src="/de2fb4a7-4449-4dc1-a28d-2ea2f3dcda48.png"
            />
          </span>
        </Link>
        <nav className="hidden flex-1 items-center justify-start gap-6 md:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => isActive ? "border-b-2 border-kinetic-800 pb-1 text-sm font-bold uppercase tracking-[0.15em] text-kinetic-800" : "pb-1 text-sm font-bold uppercase tracking-[0.15em] text-stone-500 transition hover:text-kinetic-800"}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white" onClick={switchRole} type="button">{isAdmin ? "Use Customer" : "Use Admin"}</button>
          {!adminArea && (
            <Link className="relative inline-grid h-11 w-11 place-items-center rounded-full bg-white shadow" to="/cart">
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="absolute -right-1 -top-1 inline-grid h-6 w-6 place-items-center rounded-full bg-kinetic-800 text-[11px] font-bold text-white">{cartCount}</span>
            </Link>
          )}
          <Link className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-stone-800 shadow" to="/profile">{currentUser?.name?.split(" ")[0] ?? "Guest"}</Link>
        </div>
      </div>
    </header>
  );
}

export default Header;