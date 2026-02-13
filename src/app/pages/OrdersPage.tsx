import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/supabase';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Separator } from '@/app/components/ui/separator';
import { Package, Clock, CheckCircle, XCircle, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface Order {
  id: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>;
  total: number;
  status: 'pending' | 'approved' | 'rejected';
  fullName: string;
  phone: string;
  address: string;
  note?: string;
  createdAt: string;
}

const statusConfig = {
  pending: {
    label: 'Chờ xử lý',
    icon: Clock,
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  },
  approved: {
    label: 'Đã duyệt',
    icon: CheckCircle,
    color: 'bg-green-100 text-green-800 border-green-200',
  },
  rejected: {
    label: 'Đã hủy',
    icon: XCircle,
    color: 'bg-red-100 text-red-800 border-red-200',
  },
};

export default function OrdersPage() {
  const { user, accessToken } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && accessToken) {
      loadOrders();
    }
  }, [user, accessToken]);

  const loadOrders = async () => {
    if (!accessToken) return;
    
    setLoading(true);
    try {
      const { orders: ords } = await api.getOrders(accessToken);
      setOrders(ords || []);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16">
        <div className="text-6xl mb-6">🔒</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Vui lòng đăng nhập
        </h2>
        <p className="text-gray-600 mb-8">
          Bạn cần đăng nhập để xem đơn hàng
        </p>
        <Link href="/auth">
          <a>
            <Button size="lg">Đăng nhập</Button>
          </a>
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="h-24 bg-gray-200 rounded animate-pulse" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16">
        <div className="text-6xl mb-6">📦</div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Chưa có đơn hàng nào
        </h2>
        <p className="text-gray-600 mb-8">
          Bạn chưa đặt đơn hàng nào. Hãy bắt đầu mua sắm ngay!
        </p>
        <Link href="/products">
          <a>
            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Mua sắm ngay
            </Button>
          </a>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Đơn hàng của tôi</h1>
        <p className="text-gray-600">
          Bạn có <span className="font-semibold">{orders.length}</span> đơn hàng
        </p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          const StatusIcon = statusConfig[order.status].icon;
          
          return (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Đơn hàng #{order.id.substring(0, 8)}
                    </CardTitle>
                    <p className="text-sm text-gray-600">
                      Đặt ngày {new Date(order.createdAt).toLocaleDateString('vi-VN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <Badge className={statusConfig[order.status].color}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {statusConfig[order.status].label}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Items */}
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex items-center justify-between">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">
                            {item.price.toLocaleString('vi-VN')}đ × {item.quantity}
                          </p>
                        </div>
                        <p className="font-semibold">
                          {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Shipping Info */}
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Người nhận</p>
                    <p className="font-medium">{order.fullName}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Số điện thoại</p>
                    <p className="font-medium">{order.phone}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-gray-600">Địa chỉ giao hàng</p>
                    <p className="font-medium">{order.address}</p>
                  </div>
                  {order.note && (
                    <div className="md:col-span-2">
                      <p className="text-gray-600">Ghi chú</p>
                      <p className="font-medium">{order.note}</p>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold">Tổng cộng</span>
                  <span className="text-2xl font-bold text-orange-500">
                    {order.total.toLocaleString('vi-VN')}đ
                  </span>
                </div>

                {/* Status Messages */}
                {order.status === 'pending' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">
                      <strong>Đơn hàng đang được xử lý.</strong> Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.
                    </p>
                  </div>
                )}
                {order.status === 'approved' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-sm text-green-800">
                      <strong>Đơn hàng đã được duyệt!</strong> Hàng sẽ được giao đến bạn trong 1-3 ngày.
                    </p>
                  </div>
                )}
                {order.status === 'rejected' && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-800">
                      <strong>Đơn hàng đã bị hủy.</strong> Vui lòng liên hệ với chúng tôi để biết thêm chi tiết.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
