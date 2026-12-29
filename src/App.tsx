import { useState } from 'react';
import FloatingNavbar from './components/FloatingNavbar.jsx';
import Footer from './components/Footer.jsx';
import HeroSection from './components/HeroSection.jsx';
import PricingSection from './components/PricingSection.jsx';
import ReviewSection from './components/ReviewSection.jsx';
import WhatsappContact from './components/WhatsappContact.jsx';
import WhyAtmaSection from './components/WhyAtmaSection.jsx';
import { usePackets } from './hooks/usePackets.js';

export function App() {
  const { packets, manualPackets, maticPackets, isLoading } = usePackets();
  const [selectedBranchId, setSelectedBranchId] = useState('galuh-mas');
  const [selectedPackageId, setSelectedPackageId] = useState(2);

  const effectivePackageId = packets.some(
    (p) => Number(p.id) === Number(selectedPackageId)
  )
    ? Number(selectedPackageId)
    : ((packets.find((p) => p.best_seller) ?? packets[0])?.id ?? 2);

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

        <WhyAtmaSection />

        <PricingSection
          manualPackets={manualPackets}
          maticPackets={maticPackets}
          isLoading={isLoading}
          selectedPackageId={effectivePackageId}
          onSelectPackage={setSelectedPackageId}
        />

        <ReviewSection
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
          onAskBranch={setSelectedBranchId}
        />

        <WhatsappContact
          packets={packets}
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
          selectedPackageId={effectivePackageId}
          onSelectPackage={setSelectedPackageId}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
