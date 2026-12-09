import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { NAV_ITEMS } from "@/shared/constants/navigation";
import {
  getLastSearchUrl,
  SEARCH_PATH,
  subscribeLastSearchUrl,
} from "@/utils/common/lastSearchUrl";

export function useNavItems() {
  const pathname = usePathname();
  const lastSearchUrl = useSyncExternalStore(
    subscribeLastSearchUrl,
    getLastSearchUrl,
    () => SEARCH_PATH,
  );

  return NAV_ITEMS.map(({ path, label, shortLabel, icon }) => ({
    path,
    label,
    shortLabel,
    icon,
    href: path === SEARCH_PATH ? lastSearchUrl : path,
    isActive: pathname.startsWith(path),
  }));
}
