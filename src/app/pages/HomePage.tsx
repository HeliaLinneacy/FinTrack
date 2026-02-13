import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { api } from '@/lib/supabase';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';
import { ArrowRight, Star, TrendingUp, ShieldCheck } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { useCart } from '@/contexts/CartContext';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  rating?: number;
}

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const { products } = await api.getProducts({ sort: 'createdAt' });
      setFeaturedProducts(products?.slice(0, 6) || []);
    } catch (error) {
      console.error('Error loading featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-50 to-pink-50 rounded-3xl overflow-hidden">
        <div className="container mx-auto px-6 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
                Đồ ăn vặt
                <span className="block bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                  ngon không cưỡng nổi
                </span>
              </h1>
              <p className="text-lg text-gray-600">
                Khám phá bộ sưu tập đồ ăn vặt đa dạng, chất lượng cao với giá tốt nhất. 
                Giao hàng nhanh chóng tận nơi!
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products">
                  <a>
                    <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600">
                      Mua ngay
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </a>
                </Link>
                <Link href="/products?category=bestseller">
                  <a>
                    <Button size="lg" variant="outline">
                      Sản phẩm bán chạy
                    </Button>
                  </a>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-80 rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&h=600&fit=crop"
                  alt="Snacks"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8">
        <Card className="border-2 hover:shadow-lg transition">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100">
              <TrendingUp className="h-8 w-8 text-orange-500" />
            </div>
            <h3 className="text-xl font-bold">Chất lượng cao</h3>
            <p className="text-gray-600">
              Sản phẩm được chọn lọc kỹ càng, đảm bảo vệ sinh an toàn thực phẩm
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:shadow-lg transition">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pink-100">
              <ShieldCheck className="h-8 w-8 text-pink-500" />
            </div>
            <h3 className="text-xl font-bold">Giao hàng nhanh</h3>
            <p className="text-gray-600">
              Đặt hàng dễ dàng, giao hàng nhanh chóng trong 24h
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:shadow-lg transition">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100">
              <Star className="h-8 w-8 text-purple-500" />
            </div>
            <h3 className="text-xl font-bold">Giá tốt nhất</h3>
            <p className="text-gray-600">
              Cam kết giá cả cạnh tranh, nhiều ưu đãi hấp dẫn
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Featured Products */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Sản phẩm nổi bật</h2>
            <p className="text-gray-600 mt-2">Những món ăn vặt được yêu thích nhất</p>
          </div>
          <Link href="/products">
            <a>
              <Button variant="outline">
                Xem tất cả
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </Link>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="h-48 bg-gray-200 animate-pulse" />
                <CardContent className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-xl transition group">
                <Link href={`/product/${product.id}`}>
                  <a>
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                      />
                      {product.rating && (
                        <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-semibold">{product.rating}</span>
                        </div>
                      )}
                    </div>
                  </a>
                </Link>
                <CardContent className="p-4 space-y-3">
                  <Link href={`/product/${product.id}`}>
                    <a className="block">
                      <h3 className="font-semibold text-lg hover:text-orange-500 transition">
                        {product.name}
                      </h3>
                    </a>
                  </Link>
                  <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-2xl font-bold text-orange-500">
                      {product.price.toLocaleString('vi-VN')}đ
                    </span>
                    <Button
                      size="sm"
                      onClick={() => addToCart(product)}
                      className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600"
                    >
                      Thêm vào giỏ
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-3xl overflow-hidden">
        <div className="container mx-auto px-6 py-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Đăng ký ngay để nhận ưu đãi đặc biệt!
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Giảm giá 20% cho đơn hàng đầu tiên và nhiều khuyến mãi hấp dẫn khác
          </p>
          <Link href="/auth">
            <a>
              <Button size="lg" variant="secondary" className="bg-white text-orange-500 hover:bg-gray-100">
                Đăng ký tài khoản
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
