import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/supabase';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Badge } from '@/app/components/ui/badge';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Package,
  ShoppingCart,
  Star,
  TrendingUp,
  DollarSign,
  Users,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import ProductManagement from '@/app/components/admin/ProductManagement';
import CategoryManagement from '@/app/components/admin/CategoryManagement';
import OrderManagement from '@/app/components/admin/OrderManagement';

interface Stats {
  totalProducts: number;
  totalOrders: number;
  totalReviews: number;
  totalRevenue: number;
  ordersByStatus: {
    pending: number;
    approved: number;
    rejected: number;
  };
  revenueByMonth: Array<{
    month: string;
    revenue: number;
  }>;
}

const COLORS = ['#f97316', '#ec4899', '#8b5cf6', '#10b981'];

export default function AdminDashboard() {
  const { user, accessToken, isAdmin } = useAuth();
  const [, setLocation] = useLocation();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLocation('/auth');
      return;
    }
    
    if (!isAdmin) {
      setLocation('/');
      return;
    }

    loadStats();
  }, [user, isAdmin, accessToken]);

  const loadStats = async () => {
    if (!accessToken) return;

    setLoading(true);
    try {
      const { stats: data } = await api.getStats(accessToken);
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-6">🚫</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Không có quyền truy cập
        </h2>
        <p className="text-gray-600 mb-8">
          Bạn không có quyền truy cập trang quản trị
        </p>
        <Link href="/">
          <a>
            <Button>Về trang chủ</Button>
          </a>
        </Link>
      </div>
    );
  }

  const orderStatusData = stats
    ? [
        { name: 'Chờ xử lý', value: stats.ordersByStatus.pending },
        { name: 'Đã duyệt', value: stats.ordersByStatus.approved },
        { name: 'Đã hủy', value: stats.ordersByStatus.rejected },
      ]
    : [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Trang quản trị</h1>
        <p className="text-gray-600">Quản lý sản phẩm, đơn hàng và xem thống kê</p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="products">Sản phẩm</TabsTrigger>
          <TabsTrigger value="orders">Đơn hàng</TabsTrigger>
          <TabsTrigger value="categories">Danh mục</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {loading ? (
            <div className="grid md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="h-20 bg-gray-200 rounded animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : stats ? (
            <>
              {/* Stats Cards */}
              <div className="grid md:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Tổng sản phẩm</p>
                        <p className="text-3xl font-bold mt-2">{stats.totalProducts}</p>
                      </div>
                      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                        <Package className="h-6 w-6 text-orange-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Tổng đơn hàng</p>
                        <p className="text-3xl font-bold mt-2">{stats.totalOrders}</p>
                      </div>
                      <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                        <ShoppingCart className="h-6 w-6 text-pink-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Tổng đánh giá</p>
                        <p className="text-3xl font-bold mt-2">{stats.totalReviews}</p>
                      </div>
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                        <Star className="h-6 w-6 text-purple-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Doanh thu</p>
                        <p className="text-2xl font-bold mt-2">
                          {stats.totalRevenue.toLocaleString('vi-VN')}đ
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-green-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Charts */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Doanh thu theo tháng</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={stats.revenueByMonth}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip
                          formatter={(value: number) => value.toLocaleString('vi-VN') + 'đ'}
                        />
                        <Legend />
                        <Bar dataKey="revenue" name="Doanh thu" fill="#f97316" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Order Status Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Trạng thái đơn hàng</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={orderStatusData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={(entry) => `${entry.name}: ${entry.value}`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {orderStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : null}
        </TabsContent>

        {/* Products Tab */}
        <TabsContent value="products">
          <ProductManagement />
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders">
          <OrderManagement />
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories">
          <CategoryManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}
