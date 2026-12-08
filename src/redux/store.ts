import { configureStore } from "@reduxjs/toolkit";
import { persistenceMiddleware } from "@/redux/persistence";
import rootReducer from "@/redux/rootReducer";

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(persistenceMiddleware),
    devTools: process.env.NODE_ENV !== "production",
  });

export type { RootState } from "@/redux/rootReducer";
export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
