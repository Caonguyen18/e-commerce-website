// src/api/cartApi.ts
import axiosClient from "./axiosClient";
import type { CartItem, CartInformation } from "../types/CartItem";
import type { Product } from "../types/Product";

const cartApi = {
  // Lấy toàn bộ giỏ hàng join cart với products
  async getCart(userId: string): Promise<CartItem[]> {
    const cartRaw: CartInformation[] = await axiosClient.get(
      `/cart_items?userId=${userId}`
    );
    const products: Product[] = await axiosClient.get("/products");

    const enrichedCart: CartItem[] = cartRaw.map((item: CartInformation) => {
      const product = products.find((p: Product) => p.id === item.productId);
      if (!product) {
        throw new Error(`Product ID ${item.productId} not found`);
      }
      return {
        id: item.id,
        userId: userId,
        stock: product.stock,
        description: product.description,
        productId: item.productId,
        quantity: item.quantity,
        name: product.name,
        price: product.price,
        salePrice: product.salePrice,
        image: product.image,
      };
    });

    return enrichedCart;
  },

  // Lấy thông tin một sản phẩm trong giỏ hàng
  getCartItem(id: number): Promise<CartInformation> {
    return axiosClient.get(`/cart_items/${id}`);
  },
  // Thêm hoặc tăng số lượng sản phẩm trong cart
  async addToCart(product: Product, userId: string): Promise<CartItem> {
    const existing: CartInformation[] = await axiosClient.get(
      `/cart_items?productId=${product.id}&userId=${userId}`
    );

    let updatedItem: CartInformation;

    if (existing.length > 0) {
      const item = existing[0];
      updatedItem = await axiosClient.put(`/cart_items/${item.id}`, {
        ...item,
        quantity: item.quantity + 1,
      });
    } else {
      updatedItem = await axiosClient.post("/cart_items", {
        productId: product.id,
        quantity: 1,
        userId: userId,
      });
    }

    return {
      id: updatedItem.id,
      productId: updatedItem.productId,
      stock: product.stock,
      description: product.description,
      quantity: updatedItem.quantity,
      name: product.name,
      price: product.price,
      salePrice: product.salePrice,
      image: product.image,
    };
  },

  // Xoá item khỏi cart
  removeFromCart(id: string): Promise<void> {
    return axiosClient.delete(`/cart_items/${id}`);
  },
  // Cập nhật số lượng item trong cart
  updateCartItem(
    id: string,
    data: Partial<CartInformation>
  ): Promise<CartInformation> {
    console.log("Updating cart item:", id, data);
    return axiosClient.put(`/cart_items/${id}`, data);
  },
  // Xoá toàn bộ cart
  async clearCart(): Promise<void> {
    const items: CartInformation[] = await axiosClient.get<CartInformation[]>(
      "/cart_items"
    );
    await Promise.all(
      items.map((item) => axiosClient.delete(`/cart_items/${item.id}`))
    );
  },
};

export default cartApi;
