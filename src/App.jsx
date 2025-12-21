import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login/Login";
import Layout from "./components/layout/Layout/Layout";
import ProtectedRoute from "./state/ProtectedRoute";
import Dashboard from "./pages/Dashboard/Dashboard";
import ProductList from "./pages/Products/ProductList/ProductList";
import ProductDetail from "./pages/Products/ProductDetail/ProductDetail";
import ProductCreate from "./pages/Products/ProductCreate/ProductCreate";
import ProductEdit from "./pages/Products/ProductEdit/ProductEdit";
import OrderList from "./pages/Orders/OrderList/OrderList";
import OrderDetail from "./pages/Orders/OrderDetail/OrderDetail";
import NotFound from "./pages/NotFound/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<ProductList />} />
        <Route path="products/new" element={<ProductCreate />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="products/:id/edit" element={<ProductEdit />} />
        <Route path="orders" element={<OrderList />} />
        <Route path="orders/:id" element={<OrderDetail />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

