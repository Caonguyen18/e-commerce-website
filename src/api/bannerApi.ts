import axiosClient from "./axiosClient";
import type { Banner } from "../types/Banner";

const bannerApi = {
  async getAll(): Promise<Banner[]> {
    const banners: Banner[] = await axiosClient.get("/banners");
    // console.log("Fetched banners:", banners);
    return banners;
  },
};

export default bannerApi;
