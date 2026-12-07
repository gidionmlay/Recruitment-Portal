import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { AboutProgram } from '../components/recruitment/landing/AboutProgram';
import { CommunityPillars } from '../components/recruitment/landing/CommunityPillars';
import { ProgramBenefits } from '../components/recruitment/landing/ProgramBenefits';
import { ProgramFacts } from '../components/recruitment/landing/ProgramFacts';
import { RecruitmentCTA } from '../components/recruitment/landing/RecruitmentCTA';
import { RecruitmentFAQ } from '../components/recruitment/landing/RecruitmentFAQ';
import { RecruitmentHero } from '../components/recruitment/landing/RecruitmentHero';
import { RecruitmentProcess } from '../components/recruitment/landing/RecruitmentProcess';
import { VolunteerOpportunities } from '../components/recruitment/landing/VolunteerOpportunities';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (!target) return;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <RecruitmentHero />
      <ProgramFacts />
      <AboutProgram />
      <CommunityPillars />
      <VolunteerOpportunities />
      <ProgramBenefits />
      <RecruitmentProcess />
      <RecruitmentFAQ />
      <RecruitmentCTA />
    </>
  );
}

