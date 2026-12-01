import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocation = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handleLocation);
    return () => window.removeEventListener('popstate', handleLocation);
  }, []);

  const normalized = pathname.replace(/\/index\.html$/, '/') || '/';
  return normalized === '/' ? <Home /> : <NotFound />;
}
