import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { LandingSections, type SolutionKey } from '../components/LandingSections';

interface HomePageProps {
  onOpenModal: (mode: 'demo' | 'signin', selectedPlan?: string) => void;
  activeSolution: SolutionKey;
  onSelectSolution: (key: SolutionKey) => void;
}

export function HomePage({ onOpenModal, activeSolution, onSelectSolution }: HomePageProps) {
  return (
    <>
      <HeroSection onOpenModal={onOpenModal} />
      <LandingSections
        onOpenModal={onOpenModal}
        activeSolution={activeSolution}
        onSelectSolution={onSelectSolution}
      />
    </>
  );
}
