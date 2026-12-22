import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { Overview } from './components/Overview';
import { Gallery } from './components/Gallery';
import { Amenities } from './components/Amenities';
import { Calculator } from './components/Calculator';
import { Enquire } from './components/Enquire';
import { Footer } from './components/Footer';
import { WalkthroughModal } from './components/WalkthroughModal';
import { AddPropertyDrawer } from './components/AddPropertyDrawer';
import { AdminPage } from './components/AdminPage';

function AppShell() {
  const {
    walkthroughProperty,
    closeWalkthrough,
    setActivePropertyId,
  } = usePortfolio();

  const [isAdmin, setIsAdmin] = useState(() => window.location.hash === '#admin');

  useEffect(() => {
    const syncHash = () => setIsAdmin(window.location.hash === '#admin');
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const openAdmin = () => {
    window.location.hash = 'admin';
    setIsAdmin(true);
    window.scrollTo({ top: 0 });
  };

  const closeAdmin = () => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setIsAdmin(false);
  };

  const handleBookFromWalkthrough = (id: string) => {
    setActivePropertyId(id);
    closeWalkthrough();
    window.setTimeout(() => {
      const el = document.getElementById('enquire');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  if (isAdmin) {
    return (
      <>
        <AdminPage onExit={closeAdmin} />
        <AddPropertyDrawer />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-bone text-ink">
      <Navbar />
      <main>
        <Hero />
        <PortfolioSection />
        <Overview />
        <Gallery />
        <Amenities />
        <Calculator />
        <Enquire />
      </main>
      <Footer onOpenAdmin={openAdmin} />
      <WalkthroughModal
        property={walkthroughProperty}
        onClose={closeWalkthrough}
        onBookViewing={handleBookFromWalkthrough}
      />
      <AddPropertyDrawer />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <PortfolioProvider>
        <AppShell />
      </PortfolioProvider>
    </ErrorBoundary>
  );
}

export default App;
