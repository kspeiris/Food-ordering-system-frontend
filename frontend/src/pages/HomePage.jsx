import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { categories, foods } from "../data/mockData";
import { currency } from "../components/formatters";

function HomePage() {
  const { addToCart } = useCart();
  const featured = foods.filter((food) => food.featured);
  const sideCards = foods.slice(3, 5);

  return (
    <main className="pb-20 pt-6">
      <section className="mx-auto w-[min(1440px,calc(100%-2rem))] overflow-hidden rounded-[32px] bg-white px-6 py-8 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.08)] lg:px-10 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full bg-yellow-300 px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-yellow-900">Limited Edition Menu</span>
            <h1 className="mt-6 text-5xl font-black uppercase leading-[0.9] tracking-[-0.08em] text-stone-900 lg:text-8xl">Feed The <br /><span className="italic text-kinetic-800">Moment</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-500">Curated flavors delivered with kinetic speed. Experience the editorial selection of the city&apos;s finest kitchens.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link className="rounded-xl bg-kinetic-800 px-8 py-4 text-base font-black text-white" to="/menu">Explore All Feasts</Link>
              <Link className="rounded-xl bg-stone-200 px-8 py-4 text-base font-black text-stone-800" to="/orders">Track Orders</Link>
            </div>
          </div>
          <div className="relative min-h-[360px] lg:col-span-6 lg:min-h-[480px]">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-kinetic-200/40 blur-3xl" />
            <img className="absolute right-0 top-0 h-[72%] w-[74%] rotate-3 rounded-[28px] object-cover shadow-2xl" src={featured[0].image} alt={featured[0].name} />
            <img className="absolute bottom-0 left-0 h-[58%] w-[62%] -rotate-6 rounded-[28px] border-8 border-white object-cover shadow-xl" src={featured[1].image} alt={featured[1].name} />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 w-[min(1440px,calc(100%-2rem))]">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-3xl font-black uppercase tracking-[-0.04em] text-stone-900">The Categories</h2>
          <Link className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-kinetic-800" to="/menu">View All <span className="material-symbols-outlined text-base">arrow_forward</span></Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-3">
          {categories.map((category, index) => (
            <article className={`flex h-32 min-w-32 flex-col items-center justify-center rounded-[24px] ${index === 0 ? "bg-amber-200 text-amber-900" : "bg-stone-200 text-stone-700"}`} key={category.id}>
              <span className="material-symbols-outlined text-4xl">{category.icon}</span>
              <span className="mt-2 text-sm font-black uppercase tracking-[0.18em]">{category.name}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 w-[min(1440px,calc(100%-2rem))]">
        <div className="mb-8">
          <h2 className="text-3xl font-black uppercase tracking-[-0.04em] text-stone-900">Trending Now</h2>
          <p className="mt-2 text-stone-500">What the city is craving today.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <article className="relative overflow-hidden rounded-[28px] md:col-span-2 md:row-span-2 md:min-h-[600px]">
            <img className="h-full w-full object-cover" src={featured[2].image} alt={featured[2].name} />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-8">
              <span className="mb-4 inline-flex w-fit rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black uppercase tracking-[0.24em] text-amber-950">Healthy Pick</span>
              <h3 className="text-4xl font-black uppercase leading-none tracking-[-0.05em] text-white">{featured[2].name}</h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-white/80">{featured[2].description}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-2xl font-black text-amber-200">{currency.format(featured[2].price)}</span>
                <button className="rounded-full bg-white p-3 text-stone-900" onClick={() => addToCart(featured[2].id)} type="button"><span className="material-symbols-outlined">add_shopping_cart</span></button>
              </div>
            </div>
          </article>
          <article className="relative overflow-hidden rounded-[28px] md:col-span-2 md:min-h-[286px]">
            <img className="h-full w-full object-cover" src={featured[1].image} alt={featured[1].name} />
            <div className="absolute inset-0 flex flex-col justify-center bg-gradient-to-r from-black/70 to-transparent p-8">
              <h3 className="text-3xl font-black uppercase tracking-[-0.05em] text-white">{featured[1].name}</h3>
              <p className="mt-2 max-w-sm text-sm text-white/80">{featured[1].description}</p>
              <span className="mt-4 text-xl font-black text-amber-200">{currency.format(featured[1].price)}</span>
            </div>
          </article>
          {sideCards.map((item, index) => (
            <article className="relative overflow-hidden rounded-[28px] md:min-h-[286px]" key={item.id}>
              <img className="h-full w-full object-cover" src={item.image} alt={item.name} />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 to-transparent p-6">
                <h3 className="text-lg font-black uppercase tracking-[-0.04em] text-white">{item.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-black text-amber-200">{currency.format(item.price)}</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.18em] text-white">{index === 0 ? "Hot" : "New"}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default HomePage;