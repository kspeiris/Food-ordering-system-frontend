export const categories = [
  { id: "burgers", name: "Burgers", icon: "lunch_dining" },
  { id: "pizza", name: "Pizza", icon: "local_pizza" },
  { id: "sushi", name: "Sushi", icon: "set_meal" },
  { id: "bowls", name: "Bowls", icon: "ramen_dining" },
  { id: "desserts", name: "Desserts", icon: "icecream" },
  { id: "coffee", name: "Coffee", icon: "coffee" }
];

export const foods = [
  {
    id: 1,
    name: "Crimson Smash Burger",
    category: "burgers",
    price: 14.95,
    rating: 4.9,
    prepTime: "15 min",
    calories: 850,
    featured: true,
    description:
      "Double wagyu patties, aged cheddar, pickled onions, and habanero jam on brioche.",
    tags: ["bestseller", "spicy"],
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    name: "Truffle Hub Special",
    category: "pizza",
    price: 28,
    rating: 4.8,
    prepTime: "22 min",
    calories: 990,
    featured: true,
    description:
      "48-hour dough, black truffle cream, wild mushrooms, and pecorino with crisp edges.",
    tags: ["signature"],
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    name: "Rainbow Harvest Bowl",
    category: "bowls",
    price: 18.5,
    rating: 4.7,
    prepTime: "12 min",
    calories: 640,
    featured: true,
    description:
      "Roasted chickpeas, avocado, cabbage, tahini drizzle, and citrus herb rice.",
    tags: ["healthy"],
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 4,
    name: "Double Ember Pepperoni",
    category: "pizza",
    price: 18.5,
    rating: 4.6,
    prepTime: "19 min",
    calories: 910,
    featured: false,
    description: "Hot honey, calabrese salami, smoked mozzarella, and charred crust.",
    tags: ["top rated"],
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 5,
    name: "Kyoto Crunch Roll",
    category: "sushi",
    price: 16.75,
    rating: 4.8,
    prepTime: "14 min",
    calories: 420,
    featured: false,
    description: "Tempura prawn, avocado, spicy mayo, and sesame crunch.",
    tags: ["flash sale"],
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 6,
    name: "Velvet Tiramisu Jar",
    category: "desserts",
    price: 9.5,
    rating: 4.9,
    prepTime: "8 min",
    calories: 380,
    featured: false,
    description: "Espresso-soaked sponge, mascarpone cloud, and dark cocoa dust.",
    tags: ["new"],
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80"
  }
];

export const orderHistory = [
  {
    id: "KF-20491",
    date: "2026-03-30",
    status: "Delivered",
    total: 42.5,
    items: ["Crimson Smash Burger", "Velvet Tiramisu Jar"]
  },
  {
    id: "KF-20442",
    date: "2026-03-27",
    status: "Preparing",
    total: 31.25,
    items: ["Kyoto Crunch Roll", "Cold Brew Citrus"]
  }
];

export const adminStats = [
  { label: "Revenue Today", value: "$4,820", delta: "+12%" },
  { label: "Active Orders", value: "38", delta: "+5" },
  { label: "New Users", value: "64", delta: "+18%" },
  { label: "Low Stock Items", value: "7", delta: "Needs action" }
];

export const adminOrders = [
  { id: "KF-20501", customer: "Ava Joseph", total: "$48.20", status: "Pending" },
  { id: "KF-20499", customer: "Noah Silva", total: "$29.40", status: "Preparing" },
  { id: "KF-20497", customer: "Mia Perera", total: "$64.10", status: "Delivered" }
];

