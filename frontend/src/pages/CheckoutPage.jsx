import { Link } from "react-router-dom";
import { currency } from "../components/formatters";
import { useCart } from "../context/CartContext";

function CheckoutPage() {
  const { cartItems, subtotal } = useCart();
  const serviceFee = 2.45;
  const deliveryFee = 0;
  const total = subtotal + serviceFee + deliveryFee;

  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-20 pt-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          <section>
            <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-stone-950">Checkout</h1>
            <div className="space-y-6 rounded-[24px] bg-stone-100 p-8">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-xl font-bold text-stone-900">
                  <span className="material-symbols-outlined text-kinetic-800">location_on</span>
                  Delivery Address
                </h2>
                <button className="text-sm font-bold text-kinetic-800" type="button">Edit</button>
              </div>
              <div className="rounded-[18px] border border-stone-200 bg-white p-6">
                <p className="font-bold text-stone-900">Home</p>
                <p className="mt-1 text-stone-500">123 Gastronomy Lane, Suite 400</p>
                <p className="text-stone-500">Metro City, MC 54321</p>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-amber-700">
                  <span className="material-symbols-outlined text-base">potted_plant</span>
                  Leave at the front door
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="flex items-center gap-2 px-2 text-xl font-bold text-stone-900">
              <span className="material-symbols-outlined text-kinetic-800">payments</span>
              Payment Method
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex h-40 cursor-pointer flex-col justify-between rounded-[20px] border-2 border-kinetic-800 bg-kinetic-800/5 p-6">
                <div className="flex items-start justify-between">
                  <span className="material-symbols-outlined text-kinetic-800">credit_card</span>
                  <span className="material-symbols-outlined text-kinetic-800" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
                <div>
                  <p className="font-bold text-stone-900">???? 4242</p>
                  <p className="text-xs uppercase tracking-[0.22em] text-stone-500">Expires 12/26</p>
                </div>
              </div>
              <div className="flex h-40 cursor-pointer flex-col justify-between rounded-[20px] border border-stone-200 bg-white p-6">
                <div className="flex items-start justify-between">
                  <span className="text-lg font-black text-stone-500">PayPal</span>
                </div>
                <p className="text-sm font-medium text-stone-500">Pay with PayPal</p>
              </div>
            </div>
            <div className="space-y-4 rounded-[24px] bg-stone-200 p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="ml-1 text-xs font-bold uppercase tracking-[0.2em] text-stone-500">Card Number</label>
                  <input className="mt-1 w-full rounded-xl border-none bg-white p-3 text-stone-900 outline-none ring-0" placeholder="0000 0000 0000 0000" type="text" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="ml-1 text-xs font-bold uppercase tracking-[0.2em] text-stone-500">Expiry</label>
                    <input className="mt-1 w-full rounded-xl border-none bg-white p-3 text-stone-900 outline-none ring-0" placeholder="MM/YY" type="text" />
                  </div>
                  <div>
                    <label className="ml-1 text-xs font-bold uppercase tracking-[0.2em] text-stone-500">CVV</label>
                    <input className="mt-1 w-full rounded-xl border-none bg-white p-3 text-stone-900 outline-none ring-0" placeholder="123" type="text" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-[24px] border border-stone-200 bg-white p-8 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)]">
            <h2 className="mb-8 text-2xl font-extrabold text-stone-950">Order Summary</h2>
            <div className="mb-8 space-y-6">
              {cartItems.map((item) => (
                <div className="flex gap-4" key={item.foodId}>
                  <div className="relative h-20 w-20 flex-shrink-0">
                    <img className="h-full w-full rounded-[18px] object-cover shadow-sm" src={item.image} alt={item.name} />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-kinetic-800 text-xs font-bold text-white">{item.quantity}</span>
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-bold text-stone-900">{item.name}</h3>
                    <p className="text-xs text-stone-500">Curated add-ons and delivery ready prep</p>
                    <p className="mt-1 font-bold text-kinetic-800">{currency.format(item.lineTotal)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4 border-t border-stone-200 pt-6">
              <div className="flex justify-between text-stone-500"><span>Subtotal</span><span className="font-medium">{currency.format(subtotal)}</span></div>
              <div className="flex justify-between text-stone-500"><span>Delivery Fee</span><span className="font-medium text-lime-700">FREE</span></div>
              <div className="flex justify-between text-stone-500"><span>Service Fee</span><span className="font-medium">{currency.format(serviceFee)}</span></div>
              <div className="flex items-center justify-between pt-4">
                <span className="text-xl font-bold text-stone-950">Total</span>
                <div className="text-right">
                  <span className="block text-3xl font-black tracking-[-0.05em] text-stone-950">{currency.format(total)}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">Including VAT</span>
                </div>
              </div>
            </div>
            <Link className="mt-10 flex w-full items-center justify-center gap-3 rounded-xl bg-kinetic-800 py-5 text-lg font-extrabold text-white shadow-lg shadow-kinetic-800/20 transition hover:scale-[1.02]" to="/orders">
              Place Order
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <p className="mt-6 flex items-center justify-center gap-1 text-center text-xs font-medium text-stone-500">
              <span className="material-symbols-outlined text-sm">lock</span>
              Secure encrypted transaction
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default CheckoutPage;
