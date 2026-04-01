import { createContext, useContext, useMemo, useState } from "react";
import { adminOrders as seedOrders, adminStats as seedStats, foods as seedFoods } from "../data/mockData";

const AdminContext = createContext(null);

function AdminProvider({ children }) {
  const [foods, setFoods] = useState(seedFoods);
  const [adminOrders, setAdminOrders] = useState(seedOrders);
  const [adminStats] = useState(seedStats);

  const updateOrderStatus = (orderId) => {
    const statuses = ["Pending", "Preparing", "Delivered"];
    setAdminOrders((current) => current.map((order) => {
      if (order.id !== orderId) return order;
      const nextIndex = (statuses.indexOf(order.status) + 1) % statuses.length;
      return { ...order, status: statuses[nextIndex] };
    }));
  };

  const addFood = () => {
    setFoods((current) => {
      const id = current.length + 1;
      return [...current, {
        id,
        name: `Chef Special ${id}`,
        category: "bowls",
        price: 17.5,
        rating: 4.5,
        prepTime: "16 min",
        calories: 540,
        featured: false,
        description: "Fresh seasonal special made for the current menu rotation.",
        tags: ["new"],
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
      }];
    });
  };

  const value = useMemo(() => ({ foods, adminOrders, adminStats, updateOrderStatus, addFood }), [foods, adminOrders, adminStats]);
  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error("useAdmin must be used within AdminProvider");
  return context;
}

export { AdminProvider, useAdmin };

