import React from 'react';
import { Sparkles, ArrowRight, Cuboid, Wand2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroBProps {
  onGetStarted: () => void;
  onViewPricing: () => void;
}

/**
 * Variant B — the alternate hero (activated with ?variant=b).
 *
 * Distinct from the control in three deliberate ways so the A/B test is
 * measuring something real:
 *   1. Headline / copy: benefit-led "text to 3D in seconds" framing.
 *   2. Layout: single centered column with a 3-step pipeline strip and
 *      a floating render preview underneath, instead of a left/right split.
 *   3. CTA: primary "Start creating free" (free-trial emphasis) plus a
 *      secondary "See pricing" ghost button.
 */
const HeroB: React.FC<HeroBProps> = ({ onGetStarted, onViewPricing }) => {
  const steps = [
    { icon: Wand2, label: 'Describe' },
    { icon: Sparkles, label: 'Generate image' },
    { icon: Cuboid, label: 'Get 3D model' },
  ];

  return (
    <div className="py-12 sm:py-20 mb-8 animate-fade-in">
      <div className="hero-glow">
        <div className="glass-card rounded-3xl overflow-hidden">
          <div className="bg-gradient-to-b from-purple-600/20 via-blue-600/10 to-transparent backdrop-blur-sm p-8 sm:p-14">
            <div className="max-w-3xl mx-auto text-center space-y-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 backdrop-blur-sm rounded-full text-primary font-medium text-sm">
                <Zap className="h-4 w-4" />
                From prompt to 3D in under a minute
              </div>

              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
                Turn a sentence into a
                <br />
                <span className="text-gradient">game-ready 3D character</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                Type what you imagine, watch AI paint it, then spin it up as a real 3D
                model you can view from every angle. No modeling, no rigging, no experience needed.
              </p>

              {/* 3-step pipeline strip — the visual signature of variant B */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {steps.map((step, i) => (
                  <React.Fragment key={step.label}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-button text-sm font-medium">
                      <step.icon className="h-4 w-4 text-primary" />
                      {step.label}
                    </div>
                    {i < steps.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-muted-foreground/60 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                <Button
                  size="lg"
                  className="bg-primary text-white hover:bg-primary/90 clickable text-base px-8"
                  onClick={onGetStarted}
                >
                  Start creating free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  className="clickable text-base hover:bg-primary/5"
                  onClick={onViewPricing}
                >
                  See pricing
                </Button>
              </div>

              {/* Floating render preview */}
              <div className="relative pt-8 max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-2xl animate-pulse-subtle"></div>
                <div className="relative floating-element rounded-2xl overflow-hidden bg-black/5 backdrop-blur-sm border border-white/10 shadow-xl">
                  <img
                    src="/hero.svg"
                    alt="Example 3D character generated from a text prompt"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroB;
