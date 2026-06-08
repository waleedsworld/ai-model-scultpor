
import React from 'react';
import ModelCard from './ModelCard';

export interface Model {
  id: string;
  name: string;
  thumbnail: string;
  modelUrl: string;
  viewerUrl?: string;
  createdAt: Date;
}

interface ModelGalleryProps {
  models: Model[];
  onSelectModel: (id: string) => void;
  onDeleteModel?: (id: string) => void;
  onEditModel?: (id: string) => void;
}

const ModelGallery: React.FC<ModelGalleryProps> = ({ 
  models, 
  onSelectModel,
  onDeleteModel,
  onEditModel
}) => {
  return (
    <div id="collection" className="space-y-5 scroll-mt-24">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <span className="eyebrow text-muted-foreground mb-1.5">Gallery</span>
          <h2 className="text-2xl font-display font-bold tracking-tight">Your Collection</h2>
        </div>
        {models.length > 0 && (
          <span className="inline-flex items-center rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-mono tabular-nums text-muted-foreground">
            {models.length} {models.length === 1 ? 'model' : 'models'}
          </span>
        )}
      </div>

      {models.length === 0 ? (
        <div className="glass-card rounded-2xl px-6 py-16 text-center flex flex-col items-center">
          <div className="relative h-16 w-16 mb-5">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-blue-400/10 animate-pulse-slow" />
            <div className="absolute inset-3 rounded-xl bg-gradient-to-br from-primary to-blue-400 rotate-45" />
          </div>
          <h3 className="font-display font-semibold">No characters yet</h3>
          <p className="text-sm text-muted-foreground mt-1.5 max-w-xs">
            Generate your first character above and it will appear here, ready to view and download.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {models.map((model, i) => (
            <div key={model.id} className="animate-rise-in" style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}>
              <ModelCard
                model={model}
                onSelect={() => onSelectModel(model.id)}
                onDelete={onDeleteModel}
                onEdit={onEditModel}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ModelGallery;
