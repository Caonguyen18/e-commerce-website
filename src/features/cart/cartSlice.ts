import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import cartApi from "../../api/cartApi";

import type {
  CartState,
  CartItem,
  CartInformation,
} from "../../types/CartItem";
import type { Product } from "../../types/Product";

const initialState: CartState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchCart = createAsyncThunk<
  CartItem[],
  string, // userId là string
  { rejectValue: string }
>("cart/fetchCart", async (userId, thunkAPI) => {
  try {
    const data = await cartApi.getCart(userId);
    return data;
  } catch (err) {
    let message = "Unknown error";
    if (err instanceof Error) {
      message = err.message;
    }
    return thunkAPI.rejectWithValue(message as string);
  }
});

export const addProductToCart = createAsyncThunk<
  CartItem,
  { product: Product; userId: string },
  { rejectValue: string }
>("cart/addProduct", async ({ product, userId }, thunkAPI) => {
  try {
    const cartItemInfo = await cartApi.addToCart(product, userId);
    return cartItemInfo;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      `Lỗi khi thêm sản phẩm vào giỏ hàng. ${error}`
    );
  }
});

// src/features/cart/cartSlice.ts
export const removeFromCart = createAsyncThunk(
  "cart/remove",
  async (id: string, thunkAPI) => {
    try {
      await cartApi.removeFromCart(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        `Lỗi khi xóa sản phẩm khỏi giỏ hàng. ${error}`
      );
    }
  }
);

export const updateQuantity = createAsyncThunk(
  "cart/updateQuantity",
  async (
    { id, updatedItemCart }: { id: string; updatedItemCart: CartInformation },
    thunkAPI
  ) => {
    try {
      await cartApi.updateCartItem(id, updatedItemCart);
      return { id, updatedItemCart };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        `Lỗi khi cập nhật số lượng sản phẩm trong giỏ hàng. ${error}`
      );
    }
  }
);

export const clearCart = createAsyncThunk("cart/clear", async () => {
  await cartApi.clearCart();
  return;
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(addProductToCart.fulfilled, (state, action) => {
        const addedProduct = action.payload;
        const existingItem = state.items.find(
          (item) => item.id === addedProduct.id
        );

        if (existingItem) {
          existingItem.quantity += 1; // Increment quantity if item already in cart
        } else {
          state.items.push({ ...addedProduct, quantity: 1 }); // Add new item
        }
      })
      .addCase(addProductToCart.rejected, (_, action) => {
        console.error("Error adding to cart:", action.payload);
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(fetchCart.rejected, (_, action) => {
        console.error("Error adding fetch:", action.payload);
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(updateQuantity.fulfilled, (state, action) => {
        const item = state.items.find((i) => i.id === action.payload.id);
        if (item) {
          item.quantity = action.payload.updatedItemCart.quantity;
        }
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.items = [];
      });
  },
});

export default cartSlice.reducer;
