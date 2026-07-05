import { useEffect } from "react";
import { useLocation } from "react-router";

const usePageTracking = () => {
  const location = useLocation();

  // ページ遷移が発生したときに実行される副作用
  useEffect(() => {
    if (!window.gtag) return;

    window.gtag("event", "page_view", {
      page_path: location.pathname + location.search,
    });
  }, [location]);
};

export { usePageTracking };
