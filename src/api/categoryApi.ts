import axiosClient from "./axiosClient";
import type { Category } from "../types/Category";

const categoryApi = {
  getAll: (): Promise<Category[]> => {
    return axiosClient.get("/categories");
  },
};

export default categoryApi;
