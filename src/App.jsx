import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const products = [
    { id: 1, name: "Milk", price: 60, category: "Dairy", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400", stock: "In Stock" },
    { id: 2, name: "Bread", price: 40, category: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400", stock: "Low Stock" },
    { id: 3, name: "Rice", price: 120, category: "Grains", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400", stock: "In Stock" },
    { id: 4, name: "Eggs", price: 90, category: "Dairy", image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=400", stock: "In Stock" },
    { id: 5, name: "Apple", price: 80, category: "Fruits", image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400", stock: "In Stock" },
    { id: 6, name: "Banana", price: 50, category: "Fruits", image: "https://images.unsplash.com/photo-1574226516831-e1dff420e37f?w=400", stock: "In Stock" },
    { id: 7, name: "Tomato", price: 35, category: "Vegetables", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400", stock: "Low Stock" },
    { id: 8, name: "Potato", price: 30, category: "Vegetables", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400", stock: "In Stock" },
    { id: 9, name: "Cheese", price: 140, category: "Dairy", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400", stock: "In Stock" },
    { id: 10, name: "Butter", price: 110, category: "Dairy", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400", stock: "In Stock" },
    { id: 11, name: "Orange Juice", price: 95, category: "Beverages", image: "https://images.unsplash.com/photo-1600271886742-f049cd5bba3f?w=400", stock: "In Stock" },
    { id: 12, name: "Cookies", price: 70, category: "Bakery", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400", stock: "In Stock" }
  ];

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    const found = cart.find((p) => p.id === item.id);

    if (found) {
      setCart(
        cart.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        )
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const toggleWishlist = (item) => {
    const found = wishlist.find((p) => p.id === item.id);

    if (found) {
      setWishlist(wishlist.filter((p) => p.id !== item.id));
    } else {
      setWishlist([...wishlist, item]);
    }
  };

  const totalItems = cart.reduce((a, b) => a + b.qty, 0);
  const subtotal = cart.reduce((a, b) => a + b.price * b.qty, 0);
  const deliveryFee = subtotal >= 500 ? 0 : subtotal > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;
  const eta = subtotal > 0 ? "18 mins" : "--";

  let filtered = products.filter((item) => {
    const s = item.name.toLowerCase().includes(search.toLowerCase());
    const c = category === "All" || item.category === category;
    return s && c;
  });

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className={dark ? "container dark" : "container"}>
      <nav className="navbar">
        <h2>🛒 Grocery Store</h2>
        <div>
          ❤️ {wishlist.length} | Cart: {totalItems}
          <button onClick={() => setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>

      <h1>Premium Grocery Delivery</h1>

      <input
        className="search"
        placeholder="Search groceries..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        {["All", "Dairy", "Bakery", "Grains", "Fruits", "Vegetables", "Beverages"].map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)}>
            {cat}
          </button>
        ))}

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort</option>
          <option value="low">Price Low</option>
          <option value="high">Price High</option>
          <option value="az">A-Z</option>
        </select>
      </div>

      <div className="products">
        {filtered.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.category}</p>
            <p>{item.stock}</p>
            <p>₹{item.price}</p>

            <button onClick={() => addToCart(item)}>Add to Cart</button>
            <button onClick={() => toggleWishlist(item)}>❤️</button>
          </div>
        ))}
      </div>

      <h2>🧺 Order Summary</h2>
      <p>Items: {totalItems}</p>
      <p>Subtotal: ₹{subtotal}</p>
      <p>Delivery Fee: ₹{deliveryFee}</p>
      <p>ETA: {eta}</p>
      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default App;