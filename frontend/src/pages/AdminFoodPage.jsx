
import { currency } from "../components/formatters";
import { useAdmin } from "../context/AdminContext";

function AdminFoodPage() {
  const { foods, addFood } = useAdmin();
  const lowStock = foods.filter((food) => food.calories < 500).length;

  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-20 pt-8">
      <header className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-kinetic-800">Menu Management</p>
          <h1 className="mt-2 text-4xl font-extrabold text-stone-950">Manage Food</h1>
          <p className="mt-2 text-stone-500">Curating the kinetic culinary experience.</p>
        </div>
        <button className="rounded-xl bg-kinetic-800 px-5 py-3 text-sm font-bold text-white" onClick={addFood} type="button">
          Add New Food
        </button>
      </header>

      <section className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[24px] bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Active Menu Items</p>
          <p className="mt-2 text-3xl font-black text-stone-950">{foods.length}</p>
        </div>
        <div className="rounded-[24px] bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Low Stock Alerts</p>
          <p className="mt-2 text-3xl font-black text-amber-700">{lowStock}</p>
        </div>
        <div className="rounded-[24px] bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Categories</p>
          <p className="mt-2 text-3xl font-black text-stone-950">{new Set(foods.map((food) => food.category)).size}</p>
        </div>
        <div className="rounded-[24px] bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-stone-500">Featured Picks</p>
          <p className="mt-2 text-3xl font-black text-kinetic-800">{foods.filter((food) => food.featured).length}</p>
        </div>
      </section>

      <section className="rounded-[24px] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 p-6">
          <input className="w-full max-w-xl rounded-xl bg-stone-100 px-4 py-3 outline-none" placeholder="Search menu items by name, category, or SKU..." />
          <button className="ml-4 rounded-xl border border-stone-200 px-5 py-3 text-sm font-bold text-stone-700" type="button">
            Filters
          </button>
        </div>
        <div className="divide-y divide-stone-200">
          {foods.map((food) => {
            const stock = food.calories < 450 ? "Low Stock" : food.featured ? "Featured" : "In Stock";

            return (
              <div className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between" key={food.id}>
                <div className="flex items-center gap-4">
                  <img alt={food.name} className="h-16 w-16 rounded-xl object-cover" src={food.image} />
                  <div>
                    <p className="font-extrabold text-stone-950">{food.name}</p>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-500">{food.category}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-black text-stone-950">{currency.format(food.price)}</span>
                  <span className="text-sm font-bold text-stone-500">{food.prepTime}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] ${stock === "Low Stock" ? "bg-amber-100 text-amber-900" : stock === "Featured" ? "bg-red-50 text-kinetic-800" : "bg-stone-200 text-stone-700"}`}>
                    {stock}
                  </span>
                  <div className="flex gap-2">
                    <button className="rounded-xl bg-stone-100 px-3 py-2 text-sm font-bold text-stone-700" type="button">Edit</button>
                    <button className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700" type="button">Delete</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default AdminFoodPage;

