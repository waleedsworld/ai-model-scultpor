import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import PromptInput from '@/components/PromptInput';
import ModelViewer from '@/components/ModelViewer';
import ModelGallery, { Model } from '@/components/ModelGallery';
import PricingSection from '@/components/PricingSection';
import SubscriptionModal from '@/components/SubscriptionModal';
import HeroSection from '@/components/hero/HeroSection';
import { saveModel, getSampleModels, loadCollection, saveCollection } from '@/utils/modelUtils';
import { useToast } from "@/hooks/use-toast";
import { generateCharacterImage, generateCharacterModel, ModelGenerationResponse } from '@/services/characterAPI';
import { 
  createPayment, 
  PaymentResponse, 
  hasUsedFreeTrial, 
  recordFreeTrialUsage 
} from '@/services/paymentAPI';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Index = () => {
  // State for API steps
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isGeneratingModel, setIsGeneratingModel] = useState(false);
  const [characterName, setCharacterName] = useState('');
  const [characterDescription, setCharacterDescription] = useState('');
  const [characterColor, setCharacterColor] = useState('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | undefined>(undefined);
  const [currentModel, setCurrentModel] = useState<string | undefined>(undefined);
  const [currentModelData, setCurrentModelData] = useState<ModelGenerationResponse | undefined>(undefined);
  // Start from the user's persisted collection; fall back to the sample
  // showcase only when they have nothing saved yet.
  const [models, setModels] = useState<Model[]>(() => {
    const saved = loadCollection();
    return saved.length > 0 ? saved : getSampleModels();
  });
  const [hasSavedModels, setHasSavedModels] = useState<boolean>(() => loadCollection().length > 0);
  const [viewerUrl, setViewerUrl] = useState<string | undefined>(undefined);
  const { toast } = useToast();

  // Usage limit and subscription state
  const [hasUsedFreeGeneration, setHasUsedFreeGeneration] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentLink, setPaymentLink] = useState<string | null>(null);
  
  // Authentication context
  const { user, isSubscribed, checkSubscription } = useAuth();
  const navigate = useNavigate();
  
  // Add state for login prompt modal
  const [isLoginPromptOpen, setIsLoginPromptOpen] = useState(false);

  // Check free trial status when user changes
  useEffect(() => {
    const checkFreeTrialStatus = async () => {
      if (user) {
        const trialUsed = await hasUsedFreeTrial();
        setHasUsedFreeGeneration(trialUsed);
      } else {
        // Reset state when not logged in
        setHasUsedFreeGeneration(false);
      }
      
      // Check for subscription in auth context
      if (user) {
        checkSubscription();
      }
    };
    
    checkFreeTrialStatus();
  }, [user, checkSubscription]);

  // Function to check authentication before performing actions
  const checkAuthentication = () => {
    if (!user) {
      setIsLoginPromptOpen(true);
      toast({
        title: "Authentication Required",
        description: "Please sign in to use this feature.",
      });
      return false;
    }
    return true;
  };
  
  // Enhanced function to check usage limits
  const checkUsageLimit = async () => {
    // If user is subscribed, they have unlimited access
    if (isSubscribed) return true;
    
    // For non-subscribed logged-in users, check if they've used their free trial
    if (user) {
      const trialUsed = await hasUsedFreeTrial();
      
      if (trialUsed) {
        setIsSubscriptionModalOpen(true);
        toast({
          title: "Free trial used",
          description: "You've used your free character generation. Subscribe to create more!",
        });
        return false;
      }
    }
    
    return true;
  };
  
  // Function to handle redirect to login
  const handleRedirectToLogin = () => {
    setIsLoginPromptOpen(false);
    navigate('/auth');
  };

  // Step 1: Generate character image
  const handleGenerateImage = async (name: string, description: string, color: string) => {
    // Check if user is authenticated
    if (!checkAuthentication()) {
      return;
    }
    
    // Check usage limits
    if (!await checkUsageLimit()) {
      return;
    }
    
    setCharacterName(name);
    setCharacterDescription(description);
    setCharacterColor(color);
    setIsGeneratingImage(true);
    
    try {
      const imageData = await generateCharacterImage(name, description, color);
      setGeneratedImageUrl(imageData.image_url);
      
      // Increment usage count for non-subscribed users
      if (!isSubscribed) {
        await recordFreeTrialUsage();
        setHasUsedFreeGeneration(true);
      }
      
      toast({
        title: "Image generated successfully",
        description: "You can now create a 3D model or regenerate the image.",
      });
    } catch (error) {
      toast({
        title: "Failed to generate image",
        description: "There was an error generating your character image. Please try again.",
        variant: "destructive",
      });
      console.error("Error generating image:", error);
    } finally {
      setIsGeneratingImage(false);
    }
  };
  
  // Step 2: Generate 3D model from the image
  const handleCreateModel = async () => {
    // Check if user is authenticated
    if (!checkAuthentication()) {
      return;
    }
    
    if (!generatedImageUrl) {
      toast({
        title: "No image available",
        description: "Please generate a character image first.",
        variant: "destructive",
      });
      return;
    }
    
    setIsGeneratingModel(true);
    
    try {
      const modelData = await generateCharacterModel(generatedImageUrl);
      setCurrentModelData(modelData);
      setCurrentModel(modelData.model_url);
      setViewerUrl(modelData.viewer_url);
      
      // Save the generated model to the user's collection and persist it.
      // If they were still looking at the demo samples, start a fresh
      // collection so their own creations aren't mixed in with the showcase.
      const newModel = saveModel(characterName, generatedImageUrl, modelData);
      const nextModels = hasSavedModels ? [newModel, ...models] : [newModel];
      setModels(nextModels);
      saveCollection(nextModels);
      setHasSavedModels(true);
      
      toast({
        title: "Model generated successfully",
        description: "Your 3D model has been added to your gallery.",
      });
    } catch (error) {
      toast({
        title: "Failed to generate model",
        description: "There was an error generating your 3D model. Please try again.",
        variant: "destructive",
      });
      console.error("Error generating model:", error);
    } finally {
      setIsGeneratingModel(false);
    }
  };
  
  // Handle regenerating the image
  const handleRegenerateImage = () => {
    // Check if user is authenticated
    if (!checkAuthentication()) {
      return;
    }
    
    // Check usage limits for regeneration
    if (!checkUsageLimit()) {
      return;
    }
    
    // Reset image and model data
    setGeneratedImageUrl(undefined);
    setCurrentModel(undefined);
    setCurrentModelData(undefined);
    
    // Re-trigger image generation with the same parameters
    if (characterName && characterDescription && characterColor) {
      handleGenerateImage(characterName, characterDescription, characterColor);
    }
  };
  
  const handleSelectModel = (id: string) => {
    // Check if user is authenticated
    if (!checkAuthentication()) {
      return;
    }
    
    const model = models.find(m => m.id === id);
    if (model) {
      setCurrentModel(model.modelUrl);
      setGeneratedImageUrl(model.thumbnail);
      setViewerUrl(model.viewerUrl);
      
      toast({
        title: model.name,
        description: "Model loaded successfully.",
      });
    }
  };

  // Remove a saved model from the collection (and from local storage).
  // Only applies to the user's own saved creations, not the demo samples.
  const handleDeleteModel = (id: string) => {
    const nextModels = models.filter((m) => m.id !== id);
    setModels(nextModels);
    saveCollection(nextModels);
    toast({
      title: "Removed",
      description: "That character was removed from your collection.",
    });
  };

  // Handle subscription process
  const handleSubscribe = async () => {
    if (!user) {
      setIsLoginPromptOpen(true);
      toast({
        title: "Authentication Required",
        description: "Please sign in to subscribe.",
      });
      return;
    }
    
    setIsProcessingPayment(true);
    setPaymentLink(null);
    
    try {
      const paymentData = await createPayment();
      setPaymentLink(paymentData.payment_url);
      
      toast({
        title: "Payment processing",
        description: "You'll be redirected to complete your subscription payment.",
      });
    } catch (error) {
      toast({
        title: "Payment processing error",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
      console.error("Error processing payment:", error);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  // When user clicks on a Get Started button - scroll to prompt input
  const scrollToPromptInput = () => {
    document.getElementById('prompt-input')?.scrollIntoView({ behavior: 'smooth' });
  };

  // When user clicks on the Pricing button in header - scroll to pricing section
  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Determine if the user can still use the free trial
  const canUseFreeGeneration = isSubscribed || (!user || !hasUsedFreeGeneration);

  return (
    <div className="min-h-screen bg-background">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header onPricingClick={scrollToPricing} />

      <main id="main-content" tabIndex={-1} className="page-container">
        {/* Hero Section — A/B variant switch (?variant=b for the alternate) */}
        <HeroSection onGetStarted={scrollToPromptInput} onViewPricing={scrollToPricing} />

        <div className="grid grid-cols-1 gap-6">
          <section id="prompt-input" aria-label="Create your 3D character">
            <PromptInput 
              onGenerate={handleGenerateImage} 
              isGenerating={isGeneratingImage || isGeneratingModel}
              canGenerate={canUseFreeGeneration}
            />
            
            {user && !isSubscribed && hasUsedFreeGeneration && (
              <div className="mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Free trial used</h3>
                    <p className="text-sm text-muted-foreground">Subscribe to create unlimited characters</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => setIsSubscriptionModalOpen(true)}
                    className="bg-primary text-white hover:bg-primary/90"
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Upgrade Now
                  </Button>
                </div>
              </div>
            )}
          </section>

          <ModelViewer
            modelUrl={currentModel} 
            imageUrl={generatedImageUrl}
            viewerUrl={viewerUrl}
            isLoading={false}
            isGeneratingImage={isGeneratingImage}
            isGeneratingModel={isGeneratingModel}
            onRegenerateImage={handleRegenerateImage}
            onCreateModel={handleCreateModel}
          />
          
          <ModelGallery
            models={models}
            onSelectModel={handleSelectModel}
            onDeleteModel={hasSavedModels ? handleDeleteModel : undefined}
          />
          
          <PricingSection
            onSubscribe={() => setIsSubscriptionModalOpen(true)}
            isProcessing={isProcessingPayment}
          />
        </div>
      </main>

      {/* Subscription Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
        paymentLink={paymentLink}
        isProcessing={isProcessingPayment}
        onSubscribe={handleSubscribe}
      />
      
      {/* Login Prompt Modal */}
      <Dialog
        open={isLoginPromptOpen}
        onOpenChange={setIsLoginPromptOpen}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Sign In Required</DialogTitle>
            <DialogDescription>
              You need to sign in to use this feature.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setIsLoginPromptOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleRedirectToLogin}>
              Sign In
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
