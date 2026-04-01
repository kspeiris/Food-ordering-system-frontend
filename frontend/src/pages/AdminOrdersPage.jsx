
import { useAdmin } from "../context/AdminContext";

function AdminOrdersPage() {
  const { adminOrders, updateOrderStatus } = useAdmin();
  const activeCount = adminOrders.filter((order) => order.status !== "Delivered").length;

  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-20 pt-8">
      <header className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-kinetic-800">Order Queue</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-stone-950">Manage Orders</h1>
          <p className="mt-2 text-stone-500">Real-time management of active guest orders.</p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-xl bg-stone-100 px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-500">Active Now</p>
            <p className="text-sm font-bold text-stone-950">{activeCount} Orders</p>
          </div>
        </div>
      </header>

      <section className="mb-6 grid gap-4 md:grid-cols-3">
        <input className="rounded-xl bg-white px-4 py-4 shadow-sm outline-none md:col-span-2" placeholder="Search by Order ID, Customer Name, or Items..." />
        <button className="rounded-xl bg-white px-4 py-4 text-sm font-bold text-stone-700 shadow-sm" type="button">
          Filter Status
        </button>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        {adminOrders.map((order, index) => {
          const tone =
            order.status === "Preparing"
              ? "bg-amber-100 text-amber-900"
              : order.status === "Pending"
                ? "bg-red-50 text-kinetic-800"
                : "bg-stone-200 text-stone-700";

          return (
            <article className={`rounded-[24px] bg-white p-6 shadow-sm ${index === 1 ? "xl:col-span-2" : ""}`} key={order.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded bg-stone-100 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-stone-600">{order.id}</span>
                  <h2 className="mt-3 text-xl font-extrabold text-stone-950">{order.customer}</h2>
                  <p className="mt-1 text-sm text-stone-500">Kitchen queue item ready for admin actions.</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] ${tone}`}>{order.status}</span>
              </div>
              <div className="mt-6 rounded-xl bg-stone-100 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">Grand Total</p>
                <p className="mt-2 text-3xl font-black text-stone-950">{order.total}</p>
              </div>
              <div className="mt-6 flex gap-2">
                <button className="flex-1 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm font-bold text-stone-700" type="button">Details</button>
                <button className="flex-[2] rounded-xl bg-kinetic-800 px-4 py-3 text-sm font-bold text-white" onClick={() => updateOrderStatus(order.id)} type="button">Advance Status</button>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

export default AdminOrdersPage;

