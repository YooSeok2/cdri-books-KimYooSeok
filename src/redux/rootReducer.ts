import { combineReducers } from "@reduxjs/toolkit";
import searchHistoryReducer from "@/redux/slices/searchHistorySlice";
import wishlistReducer from "@/redux/slices/wishlistSlice";

const rootReducer = combineReducers({
  searchHistory: searchHistoryReducer,
  wishlist: wishlistReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
