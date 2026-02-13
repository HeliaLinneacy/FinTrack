import { Route, Switch } from 'wouter';
import { Toaster } from '@/app/components/ui/sonner';
import { AuthProvider } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';
import { Header } from '@/app/components/Header';
import HomePage from '@/app/pages/HomePage';
import ProductsPage from '@/app/pages/ProductsPage';
import ProductDetailPage from '@/app/pages/ProductDetailPage';
import CartPage from '@/app/pages/CartPage';
import CheckoutPage from '@/app/pages/CheckoutPage';
import OrdersPage from '@/app/pages/OrdersPage';
import AuthPage from '@/app/pages/AuthPage';
import AdminDashboard from '@/app/pages/AdminDashboard';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Switch>
              <Route path="/" component={HomePage} />
              <Route path="/products" component={ProductsPage} />
              <Route path="/product/:id" component={ProductDetailPage} />
              <Route path="/cart" component={CartPage} />
              <Route path="/checkout" component={CheckoutPage} />
              <Route path="/orders" component={OrdersPage} />
              <Route path="/auth" component={AuthPage} />
              <Route path="/admin" component={AdminDashboard} />
              <Route>
                <div className="text-center py-20">
                  <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
                  <p className="text-gray-600">Trang không tồn tại</p>
                </div>
              </Route>
            </Switch>
          </main>
          <Toaster />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}