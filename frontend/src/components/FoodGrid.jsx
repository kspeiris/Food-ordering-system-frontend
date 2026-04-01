import { Link } from "react-router-dom";
import { currency } from "./formatters";

function FoodGrid({ items, addToCart }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((food, index) => (
        <article
          className={index === 0 && items.length <= 3 ? "overflow-hidden rounded-[24px] bg-white/85 shadow-glow backdrop-blur md:col-span-2" : "overflow-hidden rounded-[24px] bg-white/85 shadow-glow backdrop-blur"}
          key={food.id}
        >
          <img className="h-64 w-full object-cover" src={food.image} alt={food.name} />
          <div className="space-y-4 p-6">
            <div className="flex flex-wrap gap-2">
              {food.tags.map((tag) => (
                <span className="inline-flex rounded-full bg-ember px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-900" key={tag}>{tag}</span>
              ))}
            </div>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-black tracking-tight text-ink">{food.name}</h3>
              <strong className="text-lg font-black text-kinetic-800">{currency.format(food.price)}</strong>
            </div>
            <p className="text-sm leading-7 text-stone-600">{food.description}</p>
            <div className="flex flex-wrap gap-3 text-sm font-semibold text-stone-500">
              <span>{food.rating} stars</span>
              <span>{food.prepTime}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link className="rounded-xl bg-stone-100 px-5 py-3 text-sm font-bold text-stone-800" to={`/menu/${food.id}`}>Details</Link>
              <button className="rounded-xl bg-kinetic-800 px-5 py-3 text-sm font-bold text-white shadow-glow" onClick={() => addToCart(food.id)}>Add to cart</button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default FoodGrid;

