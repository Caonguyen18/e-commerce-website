import { Link, useNavigate } from "react-router-dom";
import type { Product } from "../types/Product";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addProductToCart } from "../features/cart/cartSlice";
import { setNotification } from "../features/notification/notificationSlice";
import {
  ShoppingCart,
  Star,
  Heart,
  Eye,
  Tag,
  Package,
  TrendingUp,
  Zap,
  CheckCircle,
  Clock
} from "lucide-react";
import { useState } from "react";

type ProductCardProps = {
  product: Product;
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const formatPrice = (price: number) =>
    price.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

  const discountPercent = Math.max(
    0,
    Math.round(100 - (product.salePrice / product.price) * 100)
  );

  const handleAddToCart = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!currentUser) {
      dispatch(
        setNotification({
          message: "Vui lòng đăng nhập để mua hàng!",
          type: "error",
        })
      );
      navigate("/login");
      return;
    }

    setIsLoading(true);
    try {
      const resultAction = await dispatch(
        addProductToCart({ product, userId: currentUser.id.toString() })
      );

      if (addProductToCart.fulfilled.match(resultAction)) {
        dispatch(
          setNotification({
            message: `Đã thêm ${product.name} vào giỏ hàng!`,
            type: "success",
          })
        );
      } else if (addProductToCart.rejected.match(resultAction)) {
        dispatch(
          setNotification({
            message: resultAction.payload ?? "Đã xảy ra lỗi khi thêm vào giỏ hàng.",
            type: "error",
          })
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleWishlist = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    dispatch(
      setNotification({
        message: isWishlisted ? "Đã xóa khỏi yêu thích" : "Đã thêm vào yêu thích",
        type: "success",
      })
    );
  };

  const getStockStatus = () => {
    if (product.stock === 0) return { text: "Hết hàng", color: "red", icon: Clock };
    if (product.stock <= 10) return { text: `Chỉ còn ${product.stock}`, color: "orange", icon: Zap };
    return { text: "Còn hàng", color: "green", icon: CheckCircle };
  };

  const stockStatus = getStockStatus();
  const StockIcon = stockStatus.icon;

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1">
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative w-full aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          {/* Discount Badge */}
          {product.salePrice < product.price && (
            <div className="absolute top-3 left-3 z-20">
              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                <Tag className="w-3 h-3" />
                -{discountPercent}%
              </div>
            </div>
          )}

          {/* Stock Status Badge */}
          <div className="absolute top-3 right-3 z-20">
            <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-lg ${stockStatus.color === 'red'
              ? 'bg-red-100 text-red-700'
              : stockStatus.color === 'orange'
                ? 'bg-orange-100 text-orange-700'
                : 'bg-green-100 text-green-700'
              }`}>
              <StockIcon className="w-3 h-3" />
              {stockStatus.text}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
            <button
              onClick={handleWishlist}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg ${isWishlisted
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-white/90 text-gray-600 hover:text-red-500 hover:bg-white'
                }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0 || isLoading}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg ${product.stock <= 0
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-110'
                }`}
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <ShoppingCart className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Quick View Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                <Eye className="w-5 h-5 text-gray-700" />
              </div>
            </div>
          </div>

          {/* Product Image */}
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/img/default-img.png";
            }}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Product Name */}
          <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 min-h-[40px] mb-3 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating and Sold */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${i < Math.floor(product.rating)
                      ? "text-yellow-400 fill-current"
                      : i < product.rating
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                      }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-600 ml-1">
                {product.rating.toFixed(1)}
              </span>
            </div>

            <div className="flex items-center gap-1 text-xs text-gray-500">
              <TrendingUp className="w-3 h-3" />
              <span>{product.sold}</span>
            </div>
          </div>

          {/* Price Section */}
          <div className="mb-3">
            {product.salePrice < product.price ? (
              <div className="space-y-1">
                <div className="text-lg font-bold text-red-600">
                  {formatPrice(product.salePrice)}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-xs text-red-600 font-medium">
                    Tiết kiệm {formatPrice(product.price - product.salePrice)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-lg font-bold text-gray-900">
                {formatPrice(product.price)}
              </div>
            )}
          </div>

          {/* Stock Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Package className="w-3 h-3" />
              <span>Stock: {product.stock}</span>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0 || isLoading}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${product.stock <= 0
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-md'
                }`}
            >
              {isLoading ? (
                <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin" />
              ) : product.stock <= 0 ? (
                'Hết hàng'
              ) : (
                'Thêm vào giỏ'
              )}
            </button>
          </div>
        </div>
      </Link>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-200 rounded-2xl transition-all duration-300 pointer-events-none" />
    </div>
  );
};

export default ProductCard;
