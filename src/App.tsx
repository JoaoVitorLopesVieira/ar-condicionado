import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {AcSpotlightSection} from './components/AcSpotlightSection';
import {ServicesSection} from './components/ServicesSection';
import {BeforeAfterSection} from './components/BeforeAfterSection';
import {OtherServicesImportance} from './components/OtherServicesImportance';
import {DifferentialsAndAbout} from './components/DifferentialsAndAbout';
import {FaqSection} from './components/FaqSection';
import {FinalCtaAndFooter} from './components/FinalCtaAndFooter';

export default function App() {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-white text-slate-800">
      <Header />
      <main className="flex-1 w-full">
        <HeroSection />
        <AcSpotlightSection />
        <ServicesSection />
        <BeforeAfterSection />
        <OtherServicesImportance />
        <DifferentialsAndAbout />
        <FaqSection />
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}
