import React from 'react';
import { useVariant } from '@/hooks/useVariant';
import HeroA from './HeroA';
import HeroB from './HeroB';

interface HeroSectionProps {
  onGetStarted: () => void;
  onViewPricing: () => void;
}

/**
 * A/B landing hero switcher.
 *
 * Renders the control hero (variant A) by default and the alternate hero
 * (variant B) when the URL contains ?variant=b. Both variants share the
 * same callbacks so the downstream generate/pricing flows are identical —
 * only the above-the-fold presentation changes.
 */
const HeroSection: React.FC<HeroSectionProps> = ({ onGetStarted, onViewPricing }) => {
  const variant = useVariant();

  return variant === 'b'
    ? <HeroB onGetStarted={onGetStarted} onViewPricing={onViewPricing} />
    : <HeroA onGetStarted={onGetStarted} onViewPricing={onViewPricing} />;
};

export default HeroSection;
