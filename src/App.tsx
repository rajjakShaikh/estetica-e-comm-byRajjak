import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import AppointmentCompletion from "./pages/AppointmentCompletion";
import CartSidebar from "./components/CartSidebar";
import logo from "./images/logo.png";
import { useCartStore } from "./store/useStore";

function Shell() {
  const cartItems = useCartStore((s) => s.items);
  const location = useLocation();
  const showCart = location.pathname === "/" && cartItems.length > 0;
  return (
    <div className="flex flex-col min-h-screen bg-[#f6f9fd]">
      {/* Header */}
      <header className="h-16 w-full bg-white shadow flex items-center px-6 justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-[210px]">
          <img src={logo} alt="Estetica Logo" className="h-8 w-auto" />
        </div>
        <div className="flex flex-1 items-center justify-between">
          <div>
            <p className="font-bold text-black text-lg">
              Welcome, Back Rajjak shaikh
            </p>
          </div>
          {/* <nav className="flex gap-4 ml-2">
            <Link
              to="/"
              className="text-gray-700 font-medium hover:text-indigo-600"
            >
              Products
            </Link>
          </nav> */}
          <span className="ml-auto font-medium text-gray-800">Profile</span>
        </div>
      </header>

      {/* Page Content */}
      <div
        className={`flex-1 w-full max-w-[1600px] mx-auto flex ${
          showCart ? "pr-[340px]" : ""
        }`}
      >
        <div className="flex-1 min-w-0">
          <div className="pt-6 pb-2 px-6">
            <h1 className="text-xl font-bold text-gray-900 mb-4">Products</h1>
            <Routes>
              <Route path="/" element={<ProductsPage />} />
              <Route path="/appointment" element={<AppointmentCompletion />} />
            </Routes>
          </div>
        </div>
        {showCart && <CartSidebar />}
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}

export default App;
