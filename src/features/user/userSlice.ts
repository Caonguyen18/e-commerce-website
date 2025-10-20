import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import userApi from "../../api/userApi";
import type { UserState, User } from "../../types/User";
import { setTokens, clearTokens } from "../../utils/tokenService";

const initialState: UserState = {
  currentUser: null,
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk<
  User,
  { email: string; password: string; rememberMe?: boolean },
  { rejectValue: string }
>("user/login", async ({ email, password, rememberMe }, thunkAPI) => {
  try {
    const response = await userApi.login(email, password);
    if (response && response.user) {
      // Lưu token mock: access 5 phút, refresh 7 ngày
      setTokens(response.accessToken, response.refreshToken, 1000 * 60 * 5, 1000 * 60 * 60 * 24 * 7);
      if (rememberMe) {
        localStorage.setItem("currentUser", JSON.stringify(response.user));
      } else {
        sessionStorage.setItem("currentUser", JSON.stringify(response.user));
      }
      return response.user;
    } else {
      return thunkAPI.rejectWithValue("Email hoặc mật khẩu không đúng");
    }
  } catch (error) {
    return thunkAPI.rejectWithValue("Có lỗi xảy ra khi đăng nhập" + error);
  }
});

export const registerUser = createAsyncThunk<
  User,
  { name: string; email: string; password: string; rememberMe?: boolean },
  { rejectValue: string }
>("user/register", async ({ name, email, password, rememberMe }, thunkAPI) => {
  try {
    const response = await userApi.register(name, email, password);
    if (response && response.user) {
      setTokens(response.accessToken, response.refreshToken, 1000 * 60 * 5, 1000 * 60 * 60 * 24 * 7);
      if (rememberMe) {
        localStorage.setItem("currentUser", JSON.stringify(response.user));
      } else {
        sessionStorage.setItem("currentUser", JSON.stringify(response.user));
      }
      return response.user;
    } else {
      return thunkAPI.rejectWithValue("Đăng ký thất bại");
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Có lỗi xảy ra khi đăng ký";
    return thunkAPI.rejectWithValue(errorMessage);
  }
});

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout(state) {
      state.currentUser = null;
      localStorage.removeItem("currentUser");
      sessionStorage.removeItem("currentUser");
      clearTokens();
    },
    loadUserFromStorage(state) {
      const storedUser = localStorage.getItem("currentUser");
      if (storedUser) {
        state.currentUser = JSON.parse(storedUser);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Đăng nhập thất bại";
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.currentUser = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Đăng ký thất bại";
      });
  },
});

export const { logout, loadUserFromStorage } = userSlice.actions;
export default userSlice.reducer;
