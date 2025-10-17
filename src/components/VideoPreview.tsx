import { useState } from 'react';
import { Play, Pause, Volume2, Settings, Maximize2 } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';

interface VideoPreviewProps {
  className?: string;
  showControls?: boolean;
}

export function VideoPreview({ className = "", showControls = true }: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState([30]);
  const [volume, setVolume] = useState([80]);

  return (
    <div className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl ${className}`}>
      {/* Video Container - 9:16 aspect ratio */}
      <div className="aspect-[9/16] relative bg-gradient-to-br from-gray-900 to-gray-800">
        {/* Mock video content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white space-y-4 p-8">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Play className="w-8 h-8 text-white ml-1" />
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-lg font-semibold">Technical Document Summary</h3>
            <p className="text-sm text-gray-300">AI-Generated Video Preview</p>
          </div>
          
          {/* Mock subtitles */}
          <div className="absolute bottom-20 left-4 right-4 bg-black/80 rounded-lg p-3 text-sm text-center backdrop-blur-sm">
            Welcome to our comprehensive guide on machine learning fundamentals...
          </div>
        </div>

        {/* Glass overlay for visual depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Video Controls */}
      {showControls && (
        <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm p-4 space-y-3">
          {/* Progress Bar */}
          <div className="space-y-2">
            <Slider
              value={progress}
              onValueChange={setProgress}
              max={100}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-300">
              <span>0:15</span>
              <span>0:47</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="ghost"
                className="w-8 h-8 p-0 text-white hover:bg-white/20"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </Button>
              
              <div className="flex items-center space-x-1">
                <Volume2 className="w-4 h-4 text-gray-300" />
                <Slider
                  value={volume}
                  onValueChange={setVolume}
                  max={100}
                  step={1}
                  className="w-16"
                />
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <Button
                size="sm"
                variant="ghost"
                className="w-8 h-8 p-0 text-white hover:bg-white/20"
              >
                <Settings className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="w-8 h-8 p-0 text-white hover:bg-white/20"
              >
                <Maximize2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Scene indicators */}
      <div className="absolute top-4 right-4 flex space-x-1">
        {[1, 2, 3, 4].map((scene, index) => (
          <div
            key={scene}
            className={`w-2 h-2 rounded-full ${
              index === 1 ? 'bg-secondary' : 'bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}