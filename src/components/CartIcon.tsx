import React from "react";
import { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { fetchCart } from "../features/cart/cartSlice";
import { ShoppingCart } from "lucide-react"; // icon thư viện hoặc tuỳ bạn

const CartIcon: React.FC = () => {
  const cartItems = useAppSelector((state) => state.cart.items);
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const [totalQuantity, setTotalQuantity] = useState(0);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (currentUser?.id) {
      dispatch(fetchCart(currentUser.id.toString()));
    }
  }, [currentUser, dispatch]);

  useEffect(() => {
    setTotalQuantity(cartItems.reduce((sum) => sum + 1, 0));
  }, [cartItems]);

  return (
    <div className="relative">
      <ShoppingCart className="w-6 h-6 text-gray-700" />
      {totalQuantity > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
          {totalQuantity}
        </span>
      )}
    </div>
  );
};

export default CartIcon;
