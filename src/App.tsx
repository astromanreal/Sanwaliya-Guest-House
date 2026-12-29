import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { useStayPolicies } from './hooks/useStayPolicies';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LocationPage } from './pages/LocationPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { PricingPage } from './pages/PricingPage';
import { RoomsPage } from './pages/RoomsPage';
import { PageRoute } from './types/site';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'rooms',
  'pricing',
  'amenities',
  'location',
  'policies',
  'contact',
];

function parseRouteFromHash(): PageRoute {
  const cleaned = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (VALID_ROUTES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(parseRouteFromHash);
  const [selectedRoomForInquiry, setSelectedRoomForInquiry] = useState<string | undefined>(undefined);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const {
    policies,
    savedNotice,
    updateTimings,
    updateRule,
    addRule,
    removeRule,
    resetPolicies,
  } = useStayPolicies();

  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleNavigate = useCallback((route: PageRoute, roomId?: string) => {
    setSelectedRoomForInquiry(roomId);
    setActiveRoute(route);
    window.location.hash = route === 'home' ? '#/' : `#/${route}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <Layout activeRoute={activeRoute} onNavigate={handleNavigate} quotaExceeded={quotaExceeded}>
      {activeRoute === 'home' && <HomePage policies={policies} onNavigate={handleNavigate} />}
      {activeRoute === 'rooms' && <RoomsPage onNavigate={handleNavigate} />}
      {activeRoute === 'pricing' && <PricingPage policies={policies} onNavigate={handleNavigate} />}
      {activeRoute === 'amenities' && <AmenitiesPage onNavigate={handleNavigate} />}
      {activeRoute === 'location' && <LocationPage />}
      {activeRoute === 'policies' && (
        <PoliciesPage
          policies={policies}
          savedNotice={savedNotice}
          onUpdateTimings={updateTimings}
          onUpdateRule={updateRule}
          onAddRule={addRule}
          onRemoveRule={removeRule}
          onResetPolicies={resetPolicies}
        />
      )}
      {activeRoute === 'contact' && <ContactPage preselectedRoomId={selectedRoomForInquiry} />}
    </Layout>
  );
}
