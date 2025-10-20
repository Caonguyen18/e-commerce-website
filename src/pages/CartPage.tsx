import React, { useEffect, useRef, useState } from "react";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import {
  fetchCart,
  removeFromCart,
  // updateQuantity,
  // clearCart,
} from "../features/cart/cartSlice";
import { setNotification } from "../features/notification/notificationSlice";
import { useNavigate, Link } from "react-router-dom";
import Notification from "../components/Notification";
// import type { CartItem } from "../types/CartItem";
import CartTable from "../components/CartTable";
import { formatPrice } from "../utils/formatPrice";
import { ShoppingCart, Trash2, CreditCard, ArrowLeft } from "lucide-react";

const CartPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const cartItems = useAppSelector((state) => state.cart.items);
  const loading = useAppSelector((state) => state.cart.loading);
  const currentUser = useAppSelector((state) => state.user.currentUser);

  const checkoutRef = useRef<HTMLDivElement | null>(null);
  const [isCheckoutVisible, setIsCheckoutVisible] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    if (currentUser?.id) {
      dispatch(fetchCart(currentUser.id.toString()));
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCheckoutVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (checkoutRef.current) {
      observer.observe(checkoutRef.current);
    }

    return () => {
      if (checkoutRef.current) {
        observer.unobserve(checkoutRef.current);
      }
    };
  }, []);

  const handleRemoveSelected = () => {
    selectedIds.forEach((id) => dispatch(removeFromCart(id)));
    dispatch(
      setNotification({ message: "Đã xoá sản phẩm đã chọn", type: "success" })
    );
    setSelectedIds([]);
  };

  const totalPrice = cartItems.reduce((total, item) => {
    if (!selectedIds.includes(item.id)) return total;
    const price = item.salePrice ?? item.price ?? 0;
    return total + price * item.quantity;
  }, 0);

  const totalSelected = selectedIds.length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 font-medium">Đang tải giỏ hàng...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="relative mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
              <ShoppingCart className="w-16 h-16 text-gray-400" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-xs text-red-600 font-bold">0</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Giỏ hàng trống</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Bạn chưa có sản phẩm nào trong giỏ hàng. Hãy khám phá các sản phẩm tuyệt vời của chúng tôi!
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <ArrowLeft className="w-5 h-5" />
            Mua sắm ngay
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto p-6">
        <Notification />

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Giỏ hàng của bạn
              </h1>
              <p className="text-gray-600 mt-1">
                {cartItems.length} sản phẩm trong giỏ hàng
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <CartTable
              setSelectedIds={setSelectedIds}
              selectedIds={selectedIds}
              cartItems={cartItems}
              currentUser={currentUser}
            />
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            <div
              ref={checkoutRef}
              className="sticky top-6 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <CreditCard className="w-6 h-6" />
                  Tóm tắt đơn hàng
                </h3>
              </div>

              <div className="p-6 space-y-6">
                {/* Selected Items */}
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Sản phẩm đã chọn:</span>
                  <span className="font-semibold text-gray-900">{totalSelected}</span>
                </div>

                {/* Total Price */}
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-semibold text-gray-900">Tổng cộng:</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">Đã bao gồm thuế VAT</p>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={() => navigate("/checkout")}
                    disabled={totalSelected === 0}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Thanh toán ngay
                    </div>
                  </button>

                  {selectedIds.length > 0 && (
                    <button
                      onClick={handleRemoveSelected}
                      className="w-full flex items-center justify-center gap-2 text-red-600 hover:text-red-700 py-3 px-6 rounded-xl font-medium hover:bg-red-50 transition-all duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                      Xoá sản phẩm đã chọn
                    </button>
                  )}
                </div>

                {/* Continue Shopping */}
                <div className="border-t border-gray-200 pt-4">
                  <Link
                    to="/"
                    className="flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Tiếp tục mua sắm
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Checkout Bar */}
      {!isCheckoutVisible && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-2xl border-t border-gray-200">
          <div className="max-w-7xl mx-auto p-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Đã chọn:</span>
                  <span className="font-semibold text-gray-900">{totalSelected}</span>
                  <span className="text-sm text-gray-600 hidden sm:inline">sản phẩm</span>
                </div>

                {selectedIds.length > 0 && (
                  <button
                    onClick={handleRemoveSelected}
                    className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Xoá đã chọn</span>
                    <span className="sm:hidden">Xoá</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm text-gray-600">Tổng cộng:</p>
                  <p className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {formatPrice(totalPrice)}
                  </p>
                </div>

                <button
                  onClick={() => navigate("/checkout")}
                  disabled={totalSelected === 0}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 sm:py-3 px-4 sm:px-6 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="hidden sm:inline">Thanh toán</span>
                    <span className="sm:hidden">Mua</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
