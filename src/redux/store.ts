<<<<<<< HEAD
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import employeeReducer from "./employeeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    employee: employeeReducer,
  },
=======
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import employeeReducer from "./employeeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    employee: employeeReducer,
  },
>>>>>>> 6e197d96c547dd9441d74c16337124c9802e7a86
});