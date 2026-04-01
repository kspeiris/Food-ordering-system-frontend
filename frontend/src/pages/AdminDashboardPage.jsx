import { useAuth } from "../context/AuthContext";
import { useAdmin } from "../context/AdminContext";

function AdminDashboardPage() {
  const { adminStats, adminOrders, foods } = useAdmin();
  const { currentUser } = useAuth();

  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-20 pt-8">
      <header className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-kinetic-800">Admin Central</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-stone-950">Overview</h1>
          <p className="mt-2 text-stone-500">Signed in as {currentUser?.name ?? "Admin"}.</p>
        </div>
        <button className="rounded-lg bg-kinetic-800 px-5 py-3 text-sm font-bold text-white" type="button">Export Report</button>
      </header>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {adminStats.map((stat) => (
          <article className="rounded-[24px] bg-white p-6 shadow-sm" key={stat.label}>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">{stat.label}</p>
            <h2 className="mt-3 text-3xl font-black text-stone-950">{stat.value}</h2>
            <span className="mt-4 inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-kinetic-800">{stat.delta}</span>
          </article>
        ))}
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-[24px] bg-white p-8 shadow-sm">
          <h3 className="text-xl font-extrabold text-stone-950">Trending Items</h3>
          <div className="mt-6 space-y-4">
            {foods.slice(0, 3).map((food) => (
              <div className="flex items-center gap-4" key={food.id}>
                <img alt={food.name} className="h-16 w-16 rounded-xl object-cover" src={food.image} />
                <div className="flex-1">
                  <p className="font-bold text-stone-950">{food.name}</p>
                  <p className="text-xs text-stone-500">{food.category}</p>
                </div>
                <p className="font-black text-kinetic-800">${food.price}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-8 shadow-sm">
          <h3 className="text-xl font-extrabold text-stone-950">Recent Orders</h3>
          <div className="mt-6 space-y-4">
            {adminOrders.map((order) => (
              <div className="flex items-center justify-between gap-4" key={order.id}>
                <div>
                  <p className="font-bold text-kinetic-800">{order.id}</p>
                  <p className="text-sm text-stone-500">{order.customer}</p>
                </div>
                <span className="rounded-full bg-stone-200 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-stone-700">{order.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default AdminDashboardPage;
