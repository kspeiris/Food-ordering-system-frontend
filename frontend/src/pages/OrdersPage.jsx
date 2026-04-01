
import { Link } from "react-router-dom";
import { currency } from "../components/formatters";
import { orderHistory } from "../data/mockData";

function OrdersPage() {
  const activeCount = orderHistory.filter((order) => order.status !== "Delivered").length;

  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-20 pt-8">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-stone-950">Order History</h1>
        <p className="mt-2 max-w-2xl text-stone-500">
          Review and reorder your favorite feasts from the past.
        </p>
      </header>

      <div className="mb-10 grid gap-4 md:grid-cols-3">
        <div className="rounded-[20px] bg-white p-6 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Total Feasts</span>
          <span className="mt-2 block text-4xl font-black text-kinetic-800">{orderHistory.length}</span>
        </div>
        <div className="rounded-[20px] bg-amber-100 p-6 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-amber-900">Active Orders</span>
          <span className="mt-2 block text-4xl font-black text-amber-800">{activeCount}</span>
        </div>
        <div className="rounded-[20px] bg-stone-200 p-6 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Credits Earned</span>
          <span className="mt-2 block text-4xl font-black text-stone-950">1250</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {orderHistory.map((order) => {
          const active = order.status !== "Delivered";

          return (
            <article
              className={`rounded-[22px] bg-white p-6 shadow-sm transition hover:shadow-lg ${active ? "border-l-4 border-amber-700" : ""}`}
              key={order.id}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone-500">
                    Order #{order.id}
                  </span>
                  <h2 className="mt-2 text-xl font-extrabold text-stone-950">{order.items.join(" + ")}</h2>
                  <p className="mt-2 text-sm text-stone-500">{order.date}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] ${active ? "bg-amber-100 text-amber-900" : "bg-stone-200 text-stone-600"}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="text-2xl font-black text-stone-950">{currency.format(order.total)}</span>
                {active ? (
                  <button className="rounded-lg bg-kinetic-800 px-6 py-2 font-bold text-white" type="button">
                    Track Order
                  </button>
                ) : (
                  <Link className="rounded-lg bg-stone-200 px-6 py-2 font-bold text-stone-900" to="/menu">
                    Reorder
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

export default OrdersPage;

