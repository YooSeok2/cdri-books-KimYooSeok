"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import {
  isPersistedKey,
  loadSearchHistory,
  loadWishlist,
} from "@/redux/persistence";
import { hydrateSearchHistory } from "@/redux/slices/searchHistorySlice";
import { hydrateWishlist } from "@/redux/slices/wishlistSlice";
import { makeStore } from "@/redux/store";

const createStoreWithServerState = () => {
  const store = makeStore();
  return { store, serverState: store.getState() };
};

export default function StoreProvider({ children }: { children: ReactNode }) {
  const [{ store, serverState }] = useState(createStoreWithServerState);

  useEffect(() => {
    const syncFromStorage = () => {
      store.dispatch(hydrateSearchHistory(loadSearchHistory()));
      store.dispatch(hydrateWishlist(loadWishlist()));
    };

    const handleStorage = (event: StorageEvent) => {
      if (isPersistedKey(event.key)) syncFromStorage();
    };

    syncFromStorage();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [store]);

  return (
    <Provider store={store} serverState={serverState}>
      {children}
    </Provider>
  );
}
