import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll to the top of the page on every route change.
 * Rendered once in <App />.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
