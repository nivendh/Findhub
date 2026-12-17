import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { GetBestDealModal } from './components/GetBestDealModal';
import { Navbar } from './components/Navbar';
import { PhoneOtpModal } from './components/PhoneOtpModal';
import { PromoteShopModal } from './components/PromoteShopModal';
import { AppProvider, useApp } from './context/AppContext';
import { AdminConsolePage } from './pages/AdminConsolePage';
import { BusinessDashboardPage } from './pages/BusinessDashboardPage';
import { BusinessMicroSitePage } from './pages/BusinessMicroSitePage';
import { FreeListingWizardPage } from './pages/FreeListingWizardPage';
import { HomePage } from './pages/HomePage';
import { SearchResultsPage } from './pages/SearchResultsPage';

function ToastBanner() {
  const { toastMessage } = useApp();
  if (!toastMessage) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl">
      {toastMessage}
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const { isPromoteModalOpen, setIsPromoteModalOpen } = useApp();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900">
      {!isAdminRoute && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/listing/:slug" element={<BusinessMicroSitePage />} />
          <Route path="/free-listing" element={<FreeListingWizardPage />} />
          <Route path="/dashboard" element={<BusinessDashboardPage />} />
          <Route path="/admin/*" element={<AdminConsolePage />} />
        </Routes>
      </main>
      <GetBestDealModal />
      <PhoneOtpModal />
      <PromoteShopModal
        isOpen={isPromoteModalOpen}
        onClose={() => setIsPromoteModalOpen(false)}
      />
      <ToastBanner />
    </div>
  );
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
