import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "../layout/DashboardLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import Products from "../pages/products/Products";
import AddProduct from "../pages/products/AddProduct";
import EditProduct from "../pages/products/EditProduct";
import Categories from "../pages/categories/Categories";
import AddCategory from "../pages/categories/AddCategory";
import EditCategory from "../pages/categories/EditCategory";
import Orders from "../pages/orders/Orders";
import OrderDetails from "../pages/orders/OrderDetails";
import UserLayout from "../layout/UserLayout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// ===== Import صفحات الإنترفيس =====
import Home from "../pages/interface/Home";
import Shop from "../pages/interface/Products";
import CategoriesInterface from "../pages/interface/Categories";
import ProductDetails from "../pages/interface/ProductDetails";
import OrdersInterface from "../pages/interface/Orders";
import Cart from "../pages/interface/Cart";
import Wishlist from "../pages/interface/Wishlist";  
import Book from "../pages/interface/BookingPage";
// صفحات Footer
import About from "../pages/interface/About";
import Contact from "../pages/interface/Contact";
import FAQ from "../pages/interface/FAQ";
import Shipping from "../pages/interface/Shipping";
import Returns from "../pages/interface/Returns";

// صفحات التصنيفات
import CategoryPage from "../pages/interface/CategoryPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ===== صفحات الإنترفيس العامة ===== */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/categories" element={<CategoriesInterface />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/my-orders" element={<OrdersInterface />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />  
        <Route path="/book/:slug" element={<Book />} /> 
        {/* ===== صفحات Footer ===== */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/shipping" element={<Shipping />} />
        <Route path="/returns" element={<Returns />} />

        {/* ===== صفحات التصنيفات ===== */}
        <Route path="/categories/:category" element={<CategoryPage />} />

        {/* ===== صفحات Auth ===== */}
        <Route element={<UserLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* ===== Dashboard (Admin) ===== */}
        <Route path="/admin" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="products/edit/:id" element={<EditProduct />} />
          <Route path="categories" element={<Categories />} />
          <Route path="categories/add" element={<AddCategory />} />
          <Route path="categories/edit/:id" element={<EditCategory />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:id" element={<OrderDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}