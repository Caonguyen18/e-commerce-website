import axiosClient from "./axiosClient";
import type { User } from "../types/User";

const userApi = {
  async login(
    email: string,
    password: string
  ): Promise<{ user: User; accessToken: string; refreshToken: string } | null> {
    try {
      // Tìm user theo email và password
      const users: User[] = await axiosClient.get(`users?email=${email}&password=${password}`);

      if (users && users.length > 0) {
        const user = users[0];
        // Tạo mock access/refresh token
        const accessToken = `mock_at_${user.id}_${Date.now()}`;
        const refreshToken = `mock_rt_${user.id}_${Date.now()}`;

        return {
          user,
          accessToken,
          refreshToken
        };
      }

      return null;
    } catch (error) {
      console.error("Login failed:", error);
      return null;
    }
  },

  async register(
    name: string,
    email: string,
    password: string
  ): Promise<{ user: User; accessToken: string; refreshToken: string } | null> {
    try {
      // Kiểm tra email đã tồn tại chưa
      const existingUsers: User[] = await axiosClient.get(`users?email=${email}`);

      if (existingUsers && existingUsers.length > 0) {
        throw new Error("Email đã được sử dụng");
      }

      // Tạo user mới
      const newUser: Omit<User, 'id'> = {
        name,
        email,
        password,
        role: "customer",
        avatar: "/img/avatars/default-avatar.png"
      };

      const createdUser: User = await axiosClient.post("users", newUser);

      if (createdUser) {
        // Tạo mock access/refresh token
        const accessToken = `mock_at_${createdUser.id}_${Date.now()}`;
        const refreshToken = `mock_rt_${createdUser.id}_${Date.now()}`;

        return {
          user: createdUser,
          accessToken,
          refreshToken
        };
      }

      return null;
    } catch (error) {
      console.error("Register failed:", error);
      throw error;
    }
  },
};

export default userApi;
