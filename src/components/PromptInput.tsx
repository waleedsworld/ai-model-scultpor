
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Lock, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { hasUsedFreeTrial } from "@/services/paymentAPI";
import { useAuth } from '@/context/AuthContext';
import PromptStudio, { PromptDraft } from './PromptStudio';

interface PromptInputProps {
  onGenerate: (name: string, description: string, color: string) => void;
  isGenerating: boolean;
  canGenerate?: boolean; // New prop to control if generation is allowed
}

const PromptInput: React.FC<PromptInputProps> = ({ 
  onGenerate, 
  isGenerating,
  canGenerate = true // Default to true if not specified
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('blue');
  const [canUseFreeTrial, setCanUseFreeTrial] = useState(true);
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const { toast } = useToast();

  // Apply a draft assembled in the Prompt Studio into the form fields.
  const handleApplyStudioDraft = (draft: PromptDraft) => {
    setName(draft.name);
    setDescription(draft.description);
    setColor(draft.color);
    toast({
      title: "Prompt applied",
      description: "Your studio-crafted prompt is ready — hit Generate when you like it.",
    });
  };
  const { user, isSubscribed } = useAuth();

  // Check if user has used their free trial
  useEffect(() => {
    const checkFreeTrialStatus = async () => {
      if (user) {
        const hasUsed = await hasUsedFreeTrial();
        setCanUseFreeTrial(!hasUsed);
      } else {
        setCanUseFreeTrial(true); // Always allow if not logged in (will prompt to login)
      }
    };
    
    checkFreeTrialStatus();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // If user can't generate due to subscription limitations
    if (!canGenerate || (user && !canUseFreeTrial && !isSubscribed)) {
      toast({
        title: "Usage limit reached",
        description: "You've used your free character generation. Subscribe to create more!",
        variant: "destructive",
      });
      return;
    }
    
    if (!description.trim()) {
      toast({
        title: "Empty description",
        description: "Please enter a description for your character.",
        variant: "destructive",
      });
      return;
    }

    if (!name.trim()) {
      toast({
        title: "Empty name",
        description: "Please enter a name for your character.",
        variant: "destructive",
      });
      return;
    }
    
    onGenerate(name, description, color);
  };

  const colorOptions = [
    { name: 'Blue', value: 'blue' },
    { name: 'Red', value: 'red' },
    { name: 'Green', value: 'green' },
    { name: 'Purple', value: 'purple' },
    { name: 'Orange', value: 'orange' },
  ];

  // Determine if the user can generate based on subscription and free trial
  // Changed this logic to allow input fields to be editable even if canGenerate is false
  // Only the submission button should be disabled
  const userCanSubmit = canGenerate && (isSubscribed || canUseFreeTrial || !user);

  return (
    <div className="w-full animate-fade-in">
      <div className="rounded-2xl glass-card p-6 mb-6">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="eyebrow text-primary mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Step 01 · Describe
            </span>
            <h2 className="text-2xl font-display font-bold tracking-tight mb-1.5">Create your 3D character</h2>
            <p className="text-sm text-muted-foreground">
              Describe your character in detail and our AI will generate it for you.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="glass-button shrink-0"
            onClick={() => setIsStudioOpen(true)}
            disabled={isGenerating}
          >
            <Wand2 className="h-4 w-4 mr-2" />
            Prompt Studio
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">Character Name</label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter a name for your character..."
              className="input-focus-ring w-full"
              disabled={isGenerating}
            />
          </div>

          <div className="mt-2">
            <label htmlFor="description" className="block text-sm font-medium mb-1">Description</label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter a detailed description of your character..."
              className="input-focus-ring w-full"
              disabled={isGenerating}
            />
          </div>

          <div className="mt-2">
            <span id="color-label" className="block text-sm font-medium mb-1">Primary Color</span>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="color-label">
              {colorOptions.map((colorOption) => (
                <button
                  key={colorOption.value}
                  type="button"
                  role="radio"
                  aria-checked={color === colorOption.value}
                  onClick={() => setColor(colorOption.value)}
                  className={`w-9 h-9 rounded-full transition-all duration-300 hover:scale-110 shadow-sm ring-offset-2 ring-offset-background ${
                    color === colorOption.value
                      ? 'ring-2 ring-primary scale-110 shadow-md'
                      : 'ring-1 ring-black/10 hover:ring-black/20'
                  }`}
                  style={{ backgroundColor: colorOption.value }}
                  disabled={isGenerating}
                  title={colorOption.name}
                  aria-label={`${colorOption.name} primary color`}
                />
              ))}
            </div>
          </div>
          
          <Button
            type="submit"
            size="lg"
            className={`mt-4 h-12 text-base font-semibold clickable btn-sheen ${!userCanSubmit ? 'bg-muted hover:bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-sm'}`}
            disabled={isGenerating || !userCanSubmit}
            aria-busy={isGenerating}
          >
            {!userCanSubmit ? (
              <>
                <Lock className="h-4 w-4 mr-2" aria-hidden="true" />
                Upgrade to Generate
              </>
            ) : isGenerating ? (
              <>
                <span className="mr-2 h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                Generating…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" aria-hidden="true" />
                Generate Character
              </>
            )}
          </Button>
        </form>
        
        <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center sm:gap-3 text-xs text-muted-foreground">
          <p className="min-w-0 break-words">Try: <span className="text-foreground/70">"A warrior with glowing armor and cosmic energy"</span></p>
          <p className="font-mono tabular-nums whitespace-nowrap shrink-0" aria-live="polite">
            <span className="sr-only">Description length: </span>
            {description.length} / 200
          </p>
        </div>
      </div>

      <PromptStudio
        open={isStudioOpen}
        onOpenChange={setIsStudioOpen}
        onApply={handleApplyStudioDraft}
      />
    </div>
  );
};

export default PromptInput;
