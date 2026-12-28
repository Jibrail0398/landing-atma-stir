import { useState } from 'react';
import FloatingNavbar from './components/FloatingNavbar.jsx';
import Footer from './components/Footer.jsx';
import HeroSection from './components/HeroSection.jsx';
import PricingSection from './components/PricingSection.jsx';
import ReviewSection from './components/ReviewSection.jsx';
import WhatsappContact from './components/WhatsappContact.jsx';

export function App() {
  const [selectedBranchId, setSelectedBranchId] = useState('galuh-mas');
  const [selectedPackageId, setSelectedPackageId] = useState('manual-lancar');

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-[#0F172A] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#FACC15]"
      >
        Langsung ke konten utama
      </a>

      <FloatingNavbar />

      <main id="main-content">
        <HeroSection
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
        />

        <PricingSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />

        <ReviewSection
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
          onAskBranch={setSelectedBranchId}
        />

        <WhatsappContact
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
