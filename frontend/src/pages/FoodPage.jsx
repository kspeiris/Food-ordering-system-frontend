import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { currency } from "../components/formatters";
import { useCart } from "../context/CartContext";
import { foods } from "../data/mockData";

const addons = [
  ["Extra Aged Cheddar", 1.5],
  ["Crispy Smoked Bacon", 2.5],
  ["Fried Egg (Sunny Side)", 2],
  ["Avocado Mash", 2.25]
];

function FoodPage() {
  const { addToCart } = useCart();
  const { foodId } = useParams();
  const food = foods.find((entry) => entry.id === Number(foodId)) ?? foods[0];
  const recommendations = foods.filter((entry) => entry.id !== food.id).slice(0, 4);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    for (let count = 0; count < quantity; count += 1) addToCart(food.id);
  };

  return (
    <main className="pb-24">
      <section className="relative flex h-[614px] items-center justify-center overflow-hidden bg-stone-100 md:h-[716px]">
        <img className="absolute inset-0 h-full w-full object-cover" src={food.image} alt={food.name} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#f6f4ef]" />
        <div className="relative z-10 mx-auto w-[min(900px,calc(100%-2rem))] px-6 text-center">
          <span className="inline-flex rounded-full bg-amber-200 px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-amber-900">Chef&apos;s Signature</span>
          <h1 className="mt-5 text-5xl font-black italic tracking-[-0.06em] text-stone-950 md:text-7xl">{food.name}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-xl leading-8 text-stone-600 md:text-2xl">{food.description}</p>
        </div>
      </section>

      <section className="relative z-20 mx-auto -mt-16 w-[min(1280px,calc(100%-2rem))]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-6 rounded-[24px] bg-white p-8 shadow-sm">
              <div>
                <span className="block text-sm font-black uppercase tracking-[0.22em] text-stone-400">Starting at</span>
                <span className="mt-2 block text-5xl font-black tracking-[-0.06em] text-kinetic-800">{currency.format(food.price)}</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <div className="rounded-2xl bg-stone-100 p-3 text-center"><span className="material-symbols-outlined text-amber-700">local_fire_department</span><p className="mt-1 text-xs font-black">{food.calories} Cal</p></div>
                <div className="rounded-2xl bg-stone-100 p-3 text-center"><span className="material-symbols-outlined text-amber-700">timer</span><p className="mt-1 text-xs font-black">{food.prepTime}</p></div>
                <div className="rounded-2xl bg-stone-100 p-3 text-center"><span className="material-symbols-outlined text-amber-700">star</span><p className="mt-1 text-xs font-black">{food.rating} / 5</p></div>
              </div>
            </div>

            <div className="rounded-[24px] bg-white p-10 shadow-sm">
              <h2 className="border-l-4 border-kinetic-800 pl-4 text-2xl font-black text-stone-950">Customize Your Feast</h2>
              <p className="mb-4 mt-8 text-xs font-black uppercase tracking-[0.25em] text-stone-400">The Extra Mile</p>
              <div className="grid gap-4 md:grid-cols-2">
                {addons.map(([name, price]) => (
                  <label className="flex items-center justify-between rounded-2xl bg-stone-100 px-4 py-4" key={name}>
                    <span className="font-bold text-stone-900">{name}</span>
                    <span className="flex items-center gap-3 text-sm font-black text-amber-800">+{currency.format(price)}<input className="h-5 w-5 rounded border-stone-300 text-kinetic-800" type="checkbox" /></span>
                  </label>
                ))}
              </div>
              <p className="mb-4 mt-10 text-xs font-black uppercase tracking-[0.25em] text-stone-400">Preferences</p>
              <div className="flex flex-wrap gap-4">
                {["No Red Onions", "No Pickles", "Light Sauce", "Well Done Patty"].map((option) => (
                  <button className="rounded-full border border-stone-300 px-6 py-2 text-sm font-black text-stone-700" key={option} type="button">{option}</button>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] bg-white p-10 shadow-sm">
              <h3 className="text-2xl font-black text-stone-950">Special Instructions</h3>
              <textarea className="mt-6 h-32 w-full rounded-2xl bg-stone-100 p-4 outline-none" placeholder="e.g. Please put dressing on the side..." />
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-[24px] border border-stone-200 bg-white p-8 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.08)]">
                <h4 className="text-xl font-black text-stone-950">Your Selection</h4>
                <div className="mt-6 flex items-center justify-between rounded-full border border-stone-200 bg-stone-50 p-3">
                  <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm" disabled={quantity === 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))} type="button"><span className="material-symbols-outlined">remove</span></button>
                  <span className="px-4 text-2xl font-black text-stone-950">{quantity}</span>
                  <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm" onClick={() => setQuantity((value) => value + 1)} type="button"><span className="material-symbols-outlined">add</span></button>
                </div>
                <div className="mt-8 space-y-4">
                  <div className="flex justify-between text-stone-500"><span>Item Total</span><span>{currency.format(food.price * quantity)}</span></div>
                  <div className="flex justify-between text-stone-500"><span>Customizations</span><span>{currency.format(0)}</span></div>
                  <div className="flex items-end justify-between border-t border-dashed border-stone-300 pt-4"><span className="text-lg font-black text-stone-900">Subtotal</span><span className="text-3xl font-black tracking-[-0.05em] text-kinetic-800">{currency.format(food.price * quantity)}</span></div>
                </div>
                <button className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-kinetic-800 to-amber-400 px-5 py-5 text-xl font-black text-white" onClick={handleAddToCart} type="button"><span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>Add to Cart</button>
                <p className="mt-4 text-center text-xs font-black uppercase tracking-[0.22em] text-stone-400">Free delivery on orders over $35</p>
              </div>
              <div className="relative overflow-hidden rounded-[24px] bg-yellow-300 p-6">
                <h5 className="text-lg font-black text-yellow-950">කෑමHub Rewards</h5>
                <p className="mt-2 text-sm text-yellow-950/80">Earn 45 points with this purchase</p>
                <Link className="mt-4 inline-block text-xs font-black uppercase tracking-[0.22em] text-yellow-950 underline" to="/profile">Learn More</Link>
                <span className="material-symbols-outlined absolute -bottom-4 -right-4 rotate-12 text-8xl text-yellow-950/10">loyalty</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-24 bg-stone-100 py-24">
        <div className="mx-auto w-[min(1280px,calc(100%-2rem))]">
          <div className="mb-12 flex items-center justify-between gap-4">
            <h2 className="text-4xl font-black italic tracking-[-0.05em] text-stone-950">Compliment Your Feast</h2>
            <Link className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.22em] text-kinetic-800" to="/menu">View Menu <span className="material-symbols-outlined text-base">arrow_forward</span></Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {recommendations.map((item) => (
              <article className="overflow-hidden rounded-[24px] bg-white" key={item.id}>
                <div className="relative h-48 overflow-hidden"><img className="h-full w-full object-cover" src={item.image} alt={item.name} /><span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black tracking-[0.18em] text-stone-900">{currency.format(item.price)}</span></div>
                <div className="p-6"><h3 className="text-lg font-black text-stone-950">{item.name}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-500">{item.description}</p><button className="mt-4 w-full rounded-xl bg-stone-100 py-3 text-sm font-black text-stone-900" onClick={() => addToCart(item.id)} type="button">Add to Bag</button></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default FoodPage;

