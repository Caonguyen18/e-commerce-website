// src/api/productApi.ts
import axiosClient from "./axiosClient";
import type { Product } from "../types/Product";

const productApi = {
  getAll(): Promise<Product[]> {
    return axiosClient.get("/products");
  },
};

export default productApi;
