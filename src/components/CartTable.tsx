import React from "react";
import { useAppDispatch } from "../store/hooks";
import type { CartItem } from "../types/CartItem";
import { formatPrice } from "../utils/formatPrice";
import { removeFromCart, updateQuantity } from "../features/cart/cartSlice";
import { setNotification } from "../features/notification/notificationSlice";
import type { User } from "../types/User";
import { Trash2, Minus, Plus, Package, Tag } from "lucide-react";

type CartTableProps = {
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  cartItems: CartItem[];
  currentUser: User | null;
};

const CartTable: React.FC<CartTableProps> = ({
  selectedIds,
  setSelectedIds,
  cartItems,
  currentUser,
}) => {
  const dispatch = useAppDispatch();

  const handleSelectItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === cartItems.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(cartItems.map((item) => item.id));
    }
  };

  const handleRemoveItem = (id: string) => {
    dispatch(removeFromCart(id));
    dispatch(
      setNotification({
        message: "Đã xoá sản phẩm khỏi giỏ hàng!",
        type: "success",
      })
    );
    setSelectedIds((prev) => prev.filter((itemId) => itemId !== id));
  };

  const handleQuantityChange = (item: CartItem, quantity: number) => {
    if (quantity >= 1) {
      const id: string = item.id.toString();
      if (quantity > item.stock) {
        dispatch(
          setNotification({
            message: `Số hàng đặt vượt quá số hàng tồn kho`,
            type: "error",
          })
        );
        return;
      }
      const updatedItemCart = {
        id: item.id,
        productId: item.productId,
        quantity,
        userId: currentUser?.id || "",
      };
      dispatch(updateQuantity({ id, updatedItemCart }));
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Table Header */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" />
            Danh sách sản phẩm
          </h3>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Tổng cộng:</span>
            <span className="font-semibold text-gray-900">{cartItems.length} sản phẩm</span>
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/50">
            <tr className="text-left">
              <th className="p-4 pl-6">
                <input
                  type="checkbox"
                  checked={selectedIds.length === cartItems.length && cartItems.length > 0}
                  onChange={handleSelectAll}
                  className="h-5 w-5 accent-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
              </th>
              <th className="p-4 font-semibold text-gray-900">Sản phẩm</th>
              <th className="p-4 font-semibold text-gray-900">Đơn giá</th>
              <th className="p-4 font-semibold text-gray-900">Số lượng</th>
              <th className="p-4 font-semibold text-gray-900">Thành tiền</th>
              <th className="p-4 font-semibold text-gray-900 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {cartItems.map((item) => {
              const price = item.price ?? 0;
              const salePrice = item.salePrice ?? price;
              const isSelected = selectedIds.includes(item.id);

              return (
                <tr
                  key={item.id}
                  className={`table-row-hover ${isSelected ? 'bg-blue-50/50' : ''
                    }`}
                >
                  <td className="p-4 pl-6">
                    <input
                      type="checkbox"
                      className="h-5 w-5 accent-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      checked={isSelected}
                      onChange={() => handleSelectItem(item.id)}
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-xl border border-gray-200 shadow-sm"
                        />
                        {item.salePrice && item.salePrice < price && (
                          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                            SALE
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 text-sm leading-tight mb-1 line-clamp-2">
                          {item.name}
                        </h4>
                        {item.stock !== undefined && (
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Package className="w-3 h-3" />
                            <span>Còn lại: {item.stock}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    {item.salePrice && item.salePrice < price ? (
                      <div className="space-y-1">
                        <p className="text-red-600 font-bold text-sm">
                          {formatPrice(salePrice)}
                        </p>
                        <p className="line-through text-xs text-gray-400">
                          {formatPrice(price)}
                        </p>
                        <div className="flex items-center gap-1">
                          <Tag className="w-3 h-3 text-red-500" />
                          <span className="text-xs text-red-600 font-medium">
                            -{Math.round(((price - salePrice) / price) * 100)}%
                          </span>
                        </div>
                      </div>
                    ) : (
                      <p className="font-semibold text-gray-900">{formatPrice(price)}</p>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuantityChange(item, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-blue-50 text-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:border-blue-300"
                        disabled={item.quantity <= 1}
                        aria-label="Giảm số lượng"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        min={1}
                        onChange={(e) => handleQuantityChange(item, Number(e.target.value))}
                        className="w-16 px-3 py-2 border border-gray-300 rounded-lg text-center text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                      />
                      <button
                        onClick={() => handleQuantityChange(item, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-blue-50 text-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:border-blue-300"
                        disabled={item.quantity >= item.stock}
                        aria-label="Tăng số lượng"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {formatPrice(salePrice * item.quantity)}
                    </p>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-all duration-200 hover:scale-110 group"
                      aria-label="Xoá sản phẩm"
                    >
                      <Trash2 className="w-5 h-5 group-hover:rotate-12 transition-transform duration-200" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {cartItems.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500">Không có sản phẩm nào trong giỏ hàng</p>
        </div>
      )}
    </div>
  );
};

export default CartTable;
