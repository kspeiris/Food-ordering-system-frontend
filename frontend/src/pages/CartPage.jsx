import { Link } from "react-router-dom";
import { currency } from "../components/formatters";
import { useCart } from "../context/CartContext";

function CartPage() {
  const { cartItems, subtotal, updateQuantity } = useCart();

  return (
    <main className="page">
      <div className="container grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section>
          <div className="mb-6 rounded-[28px] bg-white/85 p-8 shadow-glow backdrop-blur">
            <span className="inline-flex rounded-full bg-kinetic-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-kinetic-800">Cart</span>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-ink">Shopping cart</h1>
          </div>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <article className="flex flex-col gap-4 rounded-[28px] bg-white/85 p-5 shadow-glow backdrop-blur md:flex-row md:items-center md:justify-between" key={item.foodId}>
                <div className="flex items-center gap-4">
                  <img className="h-24 w-24 rounded-3xl object-cover" src={item.image} alt={item.name} />
                  <div>
                    <h3 className="text-xl font-black tracking-tight text-ink">{item.name}</h3>
                    <p className="mt-1 max-w-md text-sm leading-6 text-stone-600">{item.description}</p>
                    <div className="mt-4 flex items-center gap-3">
                      <button className="inline-grid h-10 w-10 place-items-center rounded-full bg-stone-100" onClick={() => updateQuantity(item.foodId, -1)}><span className="material-symbols-outlined">remove</span></button>
                      <strong className="text-lg font-black text-ink">{item.quantity}</strong>
                      <button className="inline-grid h-10 w-10 place-items-center rounded-full bg-stone-100" onClick={() => updateQuantity(item.foodId, 1)}><span className="material-symbols-outlined">add</span></button>
                    </div>
                  </div>
                </div>
                <strong className="text-xl font-black text-kinetic-800">{currency.format(item.lineTotal)}</strong>
              </article>
            ))}
          </div>
        </section>
        <aside className="h-fit rounded-[28px] bg-white/85 p-8 shadow-glow backdrop-blur lg:sticky lg:top-24">
          <span className="inline-flex rounded-full bg-ember px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-900">Summary</span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-ink">Order total</h2>
          <div className="mt-6 space-y-4 text-sm font-semibold text-stone-600">
            <div className="flex items-center justify-between"><span>Subtotal</span><strong className="text-ink">{currency.format(subtotal)}</strong></div>
            <div className="flex items-center justify-between"><span>Delivery</span><strong className="text-ink">{currency.format(4.99)}</strong></div>
            <div className="flex items-center justify-between border-t border-stone-200 pt-4 text-lg font-black text-ink"><span>Total</span><strong>{currency.format(subtotal + 4.99)}</strong></div>
          </div>
          <Link className="mt-8 block rounded-full bg-kinetic-800 px-5 py-4 text-center text-sm font-bold uppercase tracking-[0.15em] text-white shadow-glow" to="/checkout">Continue to checkout</Link>
        </aside>
      </div>
    </main>
  );
}

export default CartPage;
