import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { categories, foods } from "../data/mockData";
import { currency } from "../components/formatters";

function MenuPage() {
  const { addToCart } = useCart();
  const hero = foods[1];

  return (
    <main className="mx-auto flex max-w-[1440px] gap-8 px-6 pb-12 pt-8">
      <aside className="hidden w-72 shrink-0 lg:block">
        <div className="sticky top-28 space-y-8">
          <section>
            <h3 className="mb-6 text-xl font-extrabold tracking-tight text-ink">Categories</h3>
            <div className="space-y-2">
              {categories.map((category, index) => (
                <button className={`group flex w-full items-center justify-between rounded-xl p-3 transition-colors ${index === 1 ? 'bg-kinetic-800 font-bold text-white shadow-md shadow-kinetic-800/20' : 'text-stone-500 hover:bg-stone-100'}`} key={category.id} type="button">
                  <span className="flex items-center gap-3">
                    <span className="material-symbols-outlined">{category.icon}</span>
                    {category.name}
                  </span>
                  {index === 1 && <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">12</span>}
                </button>
              ))}
            </div>
          </section>
          <section className="rounded-2xl bg-stone-100 p-6">
            <h3 className="mb-6 font-bold text-ink">Price Range</h3>
            <div className="space-y-4">
              <div className="relative h-1.5 rounded-full bg-stone-300">
                <div className="absolute left-1/4 right-1/4 inset-y-0 bg-kinetic-800" />
                <div className="absolute left-1/4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-kinetic-800 bg-white shadow-md" />
                <div className="absolute right-1/4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-kinetic-800 bg-white shadow-md" />
              </div>
              <div className="flex justify-between text-xs font-bold text-stone-500"><span>$5.00</span><span>$150.00</span></div>
            </div>
          </section>
          <section className="relative overflow-hidden rounded-2xl bg-yellow-300 p-6 text-amber-950">
            <div className="relative z-10">
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em]">Flash Sale</p>
              <h4 className="mb-4 text-lg font-black leading-tight">Get 30% off on all Sushi orders tonight!</h4>
              <button className="rounded-lg bg-amber-950 px-4 py-2 text-sm font-bold text-white">Claim Deal</button>
            </div>
            <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-9xl opacity-10">bolt</span>
          </section>
        </div>
      </aside>

      <section className="flex-1">
        <header className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="mb-1 text-4xl font-black tracking-[-0.04em] text-ink">Artisan Pizza</h1>
            <p className="font-medium text-stone-500">Showing 48 results</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex rounded-lg bg-stone-100 p-1">
              <button className="rounded-md bg-white px-4 py-2 text-sm font-bold shadow-sm">Most Popular</button>
              <button className="px-4 py-2 text-sm font-bold text-stone-500">Newest</button>
              <button className="px-4 py-2 text-sm font-bold text-stone-500">Price</button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          <article className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-white md:col-span-2 md:flex-row">
            <div className="relative h-64 overflow-hidden md:h-auto md:w-1/2">
              <img alt={hero.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src={hero.image} />
              <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-kinetic-800 backdrop-blur-md">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                4.9 (1.2k+)
              </div>
            </div>
            <div className="flex flex-col justify-between p-8 md:w-1/2">
              <div>
                <div className="mb-4 flex items-start justify-between">
                  <h2 className="text-2xl font-extrabold tracking-tight">The Truffle Hub Special</h2>
                  <span className="text-2xl font-black text-kinetic-800">{currency.format(hero.price)}</span>
                </div>
                <p className="mb-6 leading-relaxed text-stone-500">Hand-stretched 48-hour fermented dough topped with black truffle cream, wild forest mushrooms, and aged Pecorino Romano.</p>
              </div>
              <div className="flex items-center gap-4">
                <button className="flex-1 rounded-xl bg-kinetic-800 py-4 font-bold text-white shadow-glow" onClick={() => addToCart(hero.id)}>Quick Add</button>
                <button className="flex h-14 w-14 items-center justify-center rounded-xl bg-stone-200 text-ink"><span className="material-symbols-outlined">favorite</span></button>
              </div>
            </div>
          </article>

          {foods.slice(3).map((food) => (
            <article className="group rounded-[2rem] bg-white p-4" key={food.id}>
              <div className="relative mb-6 h-56 overflow-hidden rounded-[1.25rem]">
                <img alt={food.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src={food.image} />
                <button className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-lg" onClick={() => addToCart(food.id)}>
                  <span className="material-symbols-outlined text-kinetic-800" style={{ fontVariationSettings: "'FILL' 1" }}>add_shopping_cart</span>
                </button>
              </div>
              <div className="px-2">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-lg font-extrabold tracking-tight">{food.name}</h3>
                  <span className="font-black text-ink">{currency.format(food.price)}</span>
                </div>
                <p className="mb-4 text-sm text-stone-500">{food.description}</p>
                <div className="flex flex-wrap gap-2">
                  {food.tags.map((tag) => (
                    <span className="rounded bg-stone-200 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-600" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-stone-100 text-stone-500"><span className="material-symbols-outlined">chevron_left</span></button>
          <button className="h-10 w-10 rounded-lg bg-kinetic-800 font-bold text-white">1</button>
          <button className="h-10 w-10 rounded-lg bg-stone-100 font-bold text-stone-500">2</button>
          <button className="h-10 w-10 rounded-lg bg-stone-100 font-bold text-stone-500">3</button>
          <span className="px-2">...</span>
          <button className="h-10 w-10 rounded-lg bg-stone-100 font-bold text-stone-500">8</button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-stone-100 text-stone-500"><span className="material-symbols-outlined">chevron_right</span></button>
        </div>
      </section>
    </main>
  );
}

export default MenuPage;

