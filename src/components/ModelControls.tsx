
import React from 'react';
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { 
  RotateCw, ZoomIn, Download, Share2, Layers
} from "lucide-react";

interface ModelControlsProps {
  onRotate: () => void;
  onZoomChange: (value: number) => void;
  zoomLevel: number;
  onDownload: () => void;
}

const ModelControls: React.FC<ModelControlsProps> = ({
  onRotate,
  onZoomChange,
  zoomLevel,
  onDownload
}) => {
  return (
    <div
      className="absolute bottom-4 left-1/2 -translate-x-1/2 max-w-[calc(100%-1rem)] glass-card rounded-full px-3 sm:px-5 py-2 sm:py-3 flex items-center justify-center gap-2 sm:gap-6 animate-fade-in z-10"
      role="toolbar"
      aria-label="Model controls"
    >
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full h-9 w-9 shrink-0 bg-white bg-opacity-60"
        onClick={onRotate}
        aria-label="Auto-rotate model"
      >
        <RotateCw className="h-4 w-4" aria-hidden="true" />
      </Button>

      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <ZoomIn className="h-4 w-4 shrink-0" aria-hidden="true" />
        <Slider
          value={[zoomLevel]}
          min={0.5}
          max={3}
          step={0.1}
          onValueChange={(value) => onZoomChange(value[0])}
          className="w-14 sm:w-24"
          aria-label="Zoom level"
        />
      </div>

      <div className="h-8 w-px bg-border mx-0.5 sm:mx-1 shrink-0" aria-hidden="true"></div>

      <Button
        variant="ghost"
        size="icon"
        className="hidden sm:inline-flex rounded-full h-9 w-9 shrink-0 bg-white bg-opacity-60"
        aria-label="Toggle layers"
      >
        <Layers className="h-4 w-4" aria-hidden="true" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="rounded-full h-9 w-9 shrink-0 bg-white bg-opacity-60"
        onClick={onDownload}
        aria-label="Download model"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="rounded-full h-9 w-9 shrink-0 bg-white bg-opacity-60"
        aria-label="Share model"
      >
        <Share2 className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );
};

export default ModelControls;
