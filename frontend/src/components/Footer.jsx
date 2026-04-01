import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pb-10 pt-6">
      <div className="mx-auto w-[min(1280px,calc(100%-2rem))] overflow-hidden rounded-[28px] border border-white/60 bg-white/90 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.18)] backdrop-blur">
        <div className="grid gap-10 px-8 py-8 md:px-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:gap-12 lg:py-10">
          <div>
            <Link className="inline-flex items-center" to="/">
              <span className="flex h-[76px] w-[210px] items-center justify-start lg:h-[82px] lg:w-[228px]">
                <img alt="KaemaHub logo" className="h-full w-full object-contain object-left" src="/de2fb4a7-4449-4dc1-a28d-2ea2f3dcda48.png" />
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-7 text-stone-600">
              Fast delivery, bold flavors, and a smoother way to order from your favorite places.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="rounded-full bg-stone-100 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-stone-600">Islandwide Delivery</span>
              <span className="rounded-full bg-amber-100 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-900">Fresh Daily Picks</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-stone-400">Explore</p>
            <div className="mt-4 grid gap-3 text-sm font-semibold text-stone-600">
              <Link className="transition hover:text-kinetic-800" to="/">Home</Link>
              <Link className="transition hover:text-kinetic-800" to="/menu">Browse Menu</Link>
              <Link className="transition hover:text-kinetic-800" to="/orders">Orders</Link>
              <Link className="transition hover:text-kinetic-800" to="/profile">Profile</Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-stone-400">Access</p>
            <div className="mt-4 grid gap-3 text-sm font-semibold text-stone-600">
              <Link className="transition hover:text-kinetic-800" to="/auth">Login</Link>
              <Link className="transition hover:text-kinetic-800" to="/checkout">Checkout</Link>
              <Link className="transition hover:text-kinetic-800" to="/admin">Admin Panel</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-stone-200/80 px-8 py-4 text-sm text-stone-500 md:flex-row md:items-center md:justify-between md:px-10">
          <p>&copy; {year} KaemaHub. Crafted for a better food ordering experience.</p>
          <div className="flex flex-wrap gap-4">
            <span>Colombo, Sri Lanka</span>
            <span>Support Ready</span>
            <span>Frontend Demo Build</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;