import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    isAuthenticated: false,
  },
  reducers: {
    setLoading: (store, action) => {
      store.loading = action.payload;
    },
    setIsAuthenticated: (store, action) => {
      store.isAuthenticated = action.payload;
    },
  },
});

export default authSlice.reducer;
export const { setLoading, setIsAuthenticated } = authSlice.actions;
