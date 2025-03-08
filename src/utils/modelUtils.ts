
import { ModelGenerationResponse } from '@/services/characterAPI';
import { v4 as uuidv4 } from 'uuid';
import { Model } from '@/components/ModelGallery';

// Helper function to ensure URLs use HTTPS
export const ensureHttps = (url: string): string => {
  return url.replace('http://', 'https://');
};

// Save a generated model to the user's collection
export const saveModel = (
  name: string,
  imageUrl: string,
  modelData: ModelGenerationResponse
): Model => {
  const newModel: Model = {
    id: uuidv4(),
    name: name || 'Unnamed Character',
    thumbnail: ensureHttps(imageUrl),
    modelUrl: ensureHttps(modelData.model_url),
    viewerUrl: ensureHttps(modelData.viewer_url), // Store the viewer URL
    createdAt: new Date(),
  };

  return newModel;
};

// ---- Local persistence -------------------------------------------------
// Keeps a user's generated collection alive across page reloads so nobody
// loses the character they just conjured up. Stored under a versioned key
// so future schema changes can migrate cleanly.
const STORAGE_KEY = 'ai-model-creator/collection/v1';

// Load the persisted collection (empty array if none or if storage is
// unavailable, e.g. private-mode Safari).
export const loadCollection = (): Model[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<Omit<Model, 'createdAt'> & { createdAt: string }>;
    return parsed.map((m) => ({ ...m, createdAt: new Date(m.createdAt) }));
  } catch (error) {
    console.warn('Could not read saved collection:', error);
    return [];
  }
};

// Persist the full collection. Dates are serialised as ISO strings.
export const saveCollection = (models: Model[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(models));
  } catch (error) {
    console.warn('Could not save collection:', error);
  }
};

// Get sample models for demonstration purposes
export const getSampleModels = (): Model[] => {
  return [
    {
      id: '1',
      name: 'Robo Fighter',
      thumbnail: '/samples/robo.svg',
      modelUrl: '/samples/robo.svg',
      viewerUrl: 'https://modelviewer.dev/',
      createdAt: new Date('2023-05-15'),
    },
    {
      id: '2',
      name: 'Fantasy Wizard',
      thumbnail: '/samples/wizard.svg',
      modelUrl: '/samples/wizard.svg',
      viewerUrl: 'https://modelviewer.dev/',
      createdAt: new Date('2023-05-10'),
    },
    {
      id: '3',
      name: 'Space Explorer',
      thumbnail: '/samples/astronaut.svg',
      modelUrl: '/samples/astronaut.svg',
      viewerUrl: 'https://modelviewer.dev/',
      createdAt: new Date('2023-05-05'),
    },
  ];
};
