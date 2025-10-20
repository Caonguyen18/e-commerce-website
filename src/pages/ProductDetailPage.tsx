import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addProductToCart } from "../features/cart/cartSlice";
import { setNotification } from "../features/notification/notificationSlice";
import { fetchProducts } from "../features/product/productSlice";
import Notification from "../components/Notification";
import {
  FaStar,
  FaShoppingCart,
  FaHeart,
  FaShare,
  FaArrowLeft,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaCheckCircle,
  // FaStarHalfAlt
} from "react-icons/fa";
import {
  Package,
  Tag,
  TrendingUp,
  Eye,
  Minus,
  Plus
} from "lucide-react";
import ProductCard from "../components/ProductCard";

const formatPrice = (price: number) =>
  price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { products } = useAppSelector((state) => state.product);
  const currentUser = useAppSelector((state) => state.user.currentUser);

  const [quantity, setQuantity] = useState(1);
  // const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const product = products.find((p) => p.id === id);

  const relatedProducts = products
    .filter((p) => {
      if (!product || !product.categoryIds || !p.categoryIds) return false;
      return (
        p.id !== product.id &&
        p.categoryIds.some((cid) => product.categoryIds.includes(cid))
      );
    })
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    if (product) {
      dispatch(
        setNotification({
          message: `Đã thêm ${quantity} ${product.name} vào giỏ hàng`,
          type: "success"
        })
      );
      dispatch(
        addProductToCart({
          product,
          userId: currentUser?.id?.toString() ?? "",
          // quantity: quantity
        })
      );
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 1)) {
      setQuantity(newQuantity);
    }
  };

  const calculateDiscount = () => {
    if (!product || product.salePrice >= product.price) return 0;
    return Math.round(((product.price - product.salePrice) / product.price) * 100);
  };

  const discount = calculateDiscount();

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product)
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Không tìm thấy sản phẩm</h2>
          <p className="text-gray-600 mb-6">Sản phẩm bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <FaArrowLeft className="w-4 h-4" />
            Về trang chủ
          </Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Notification />

        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors">
              Trang chủ
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-blue-600 transition-colors">
              Sản phẩm
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium line-clamp-1">{product.name}</span>
          </div>
        </nav>

        {/* Main Product Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-6">
            <div className="relative group">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => (e.currentTarget.src = "/img/default-img.png")}
                className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-xl border border-gray-100 group-hover:shadow-2xl transition-all duration-300"
              />
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  -{discount}%
                </div>
              )}
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${isWishlisted
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-white/90 text-gray-600 hover:text-red-500 hover:bg-white shadow'
                    }`}
                >
                  <FaHeart className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full bg-white/90 text-gray-600 hover:text-blue-600 hover:bg-white shadow flex items-center justify-center transition-all duration-200">
                  <FaShare className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Rating and Reviews */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating)
                        ? 'text-yellow-400'
                        : i < product.rating
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                        }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.sold} đã bán)
                  </span>
                </div>
              </div>

              {/* Price Section */}
              <div className="mb-6">
                {discount > 0 ? (
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-red-600">
                      {formatPrice(product.salePrice)}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xl text-gray-500 line-through">
                        {formatPrice(product.price)}
                      </span>
                      <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-sm font-semibold">
                        Tiết kiệm {formatPrice(product.price - product.salePrice)}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-3xl font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </div>
                )}
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.stock === 0 ? (
                  <div className="flex items-center gap-2 text-red-600 font-semibold">
                    <FaCheckCircle className="w-4 h-4" />
                    Hết hàng
                  </div>
                ) : product.stock <= 10 ? (
                  <div className="flex items-center gap-2 text-orange-600 font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    Chỉ còn {product.stock} sản phẩm
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-green-600 font-semibold">
                    <FaCheckCircle className="w-4 h-4" />
                    Còn hàng ({product.stock} sản phẩm)
                  </div>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Số lượng:
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                    className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-blue-50 text-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:border-blue-300"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    min={1}
                    max={product.stock}
                    onChange={(e) => handleQuantityChange(Number(e.target.value))}
                    className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  />
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= product.stock}
                    className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-blue-50 text-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:border-blue-300"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                {product.stock === 0 ? (
                  <button
                    disabled
                    className="w-full bg-gray-400 text-white py-4 px-6 rounded-xl font-semibold text-lg cursor-not-allowed"
                  >
                    Hết hàng
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                  >
                    <FaShoppingCart className="w-5 h-5" />
                    Thêm vào giỏ hàng
                  </button>
                )}

                <button className="w-full bg-white border-2 border-blue-600 text-blue-600 py-4 px-6 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-200 flex items-center justify-center gap-3">
                  <FaShoppingCart className="w-5 h-5" />
                  Mua ngay
                </button>
              </div>
            </div>

            {/* Product Features */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tính năng nổi bật</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <FaTruck className="w-4 h-4 text-green-600" />
                  <span>Miễn phí vận chuyển cho đơn hàng từ 500k</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <FaShieldAlt className="w-4 h-4 text-blue-600" />
                  <span>Bảo hành chính hãng 12 tháng</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <FaUndo className="w-4 h-4 text-orange-600" />
                  <span>Đổi trả miễn phí trong 30 ngày</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Eye className="w-4 h-4 text-purple-600" />
                  <span>Xem hàng trước khi thanh toán</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-600" />
            Mô tả sản phẩm
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-blue-600" />
                Sản phẩm liên quan
              </h2>
              <Link
                to="/products"
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Xem tất cả →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
