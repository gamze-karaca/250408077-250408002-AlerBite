import { useEffect, useSyncExternalStore } from "react";
const readRoute = () => decodeURIComponent(location.hash.slice(1)) || "/";
const subscribe = (notify) => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};
export const usePath = () =>
  useSyncExternalStore(subscribe, readRoute, () => "/");
const go = (url, replace = false) => {
  if (readRoute() === url) return;
  if (replace) {
    history.replaceState(
      { sofra: true },
      "",
      location.pathname + location.search + "#" + url,
    );
    window.dispatchEvent(new Event("hashchange"));
  } else {
    history.pushState(
      { sofra: true, back: true },
      "",
      location.pathname + location.search + "#" + url,
    );
    window.dispatchEvent(new Event("hashchange"));
  }
};
export const router = {
  push: (url) => go(url),
  replace: (url) => go(url, true),
  back: () => history.back(),
  canGoBack: () => !!history.state?.back,
};
export function Redirect({ href }) {
  useEffect(() => router.replace(href), [href]);
  return null;
}
export const useLocalSearchParams = () => ({ id: usePath().split("/")[2] });
