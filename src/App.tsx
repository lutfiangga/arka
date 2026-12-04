import { useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { KineticPhilosophy } from './components/KineticPhilosophy';
import { LeadershipProof } from './components/LeadershipProof';
import { MembershipAndBooking } from './components/MembershipAndBooking';
import { Navbar } from './components/Navbar';
import { ScheduleSection } from './components/ScheduleSection';
import { TrainingZones } from './components/TrainingZones';
import type { PlanId } from './data/gymData';

export default function App() {
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>('performance');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleJumpToTrial = () => {
    const formSection = document.getElementById('daftar');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F5F7]">
      <Navbar onSelectTrial={handleJumpToTrial} />
      <main>
        <HeroSection onStartTrial={handleJumpToTrial} />
        <KineticPhilosophy />
        <TrainingZones />
        <ScheduleSection />
        <LeadershipProof />
        <MembershipAndBooking
          selectedPlanId={selectedPlanId}
          onSelectPlan={setSelectedPlanId}
          nameInputRef={nameInputRef}
        />
      </main>
      <Footer />
    </div>
  );
}
