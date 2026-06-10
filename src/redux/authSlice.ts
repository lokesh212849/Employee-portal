<<<<<<< HEAD
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: "",
  },
  reducers: {},
});

=======
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: "",
  },
  reducers: {},
});

>>>>>>> 6e197d96c547dd9441d74c16337124c9802e7a86
export default authSlice.reducer;