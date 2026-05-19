import React, { useEffect, useMemo } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { SiteHeader } from './components/shared/SiteHeader';
import { SiteFooter } from './components/shared/SiteFooter';
import { SeoHead } from './components/shared/SeoHead';
import { buildOrganizationSchema, buildWebSiteSchema } from './lib/schema';
import { Home } from './pages/Home';
import { Definition } from './pages/Definition';
import { Applications } from './pages/Applications';
import { LlmsTxt } from './pages/LlmsTxt';
import { NotFound } from './pages/NotFound';
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant' as ScrollBehavior
    });
  }, [pathname]);
  return null;
}
function Layout({ children }: {children: React.ReactNode;}) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-bg text-text-primary">
      <SiteHeader />
      <main className="flex-1 w-full">{children}</main>
      <SiteFooter />
    </div>);

}
export function App() {
  const globalJsonLd = useMemo(
    () => [buildOrganizationSchema(), buildWebSiteSchema()],
    []
  );
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SeoHead jsonLd={globalJsonLd} jsonLdId="global-schema" persistent />
      <Routes>
        <Route
          path="/"
          element={
          <Layout>
              <Home />
            </Layout>
          } />
        
        <Route
          path="/que-es-marketing-agentico"
          element={
          <Layout>
              <Definition />
            </Layout>
          } />
        
        <Route
          path="/aplicaciones"
          element={
          <Layout>
              <Applications />
            </Layout>
          } />
        
        <Route path="/llms.txt" element={<LlmsTxt />} />
        <Route
          path="*"
          element={
          <Layout>
              <NotFound />
            </Layout>
          } />
        
      </Routes>
    </BrowserRouter>);

}