import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { 
  GripVertical, 
  Play, 
  Pause, 
  Settings, 
  Trash2, 
  Copy,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Mic
} from 'lucide-react';

interface SceneCardProps {
  scene: {
    id: string;
    title: string;
    duration: number;
    thumbnail: string;
    script: string;
    hasVisual: boolean;
    hasAudio: boolean;
    isVisible: boolean;
  };
  isActive?: boolean;
  isPlaying?: boolean;
  onPlay?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onDuplicate?: () => void;
  onToggleVisibility?: () => void;
  className?: string;
}

export function SceneCard({ 
  scene, 
  isActive = false, 
  isPlaying = false,
  onPlay,
  onEdit,
  onDelete,
  onDuplicate,
  onToggleVisibility,
  className = ""
}: SceneCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className={`relative group cursor-pointer transition-all duration-200 ${
        isActive 
          ? 'ring-2 ring-secondary shadow-lg shadow-secondary/20' 
          : 'hover:shadow-md hover:border-secondary/30'
      } ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onEdit}
    >
      <CardContent className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <GripVertical className="w-4 h-4 text-muted-foreground" />
            </Button>
            <span className="text-sm font-medium text-foreground">{scene.title}</span>
          </div>
          
          <Badge variant="outline" className="text-xs">
            {scene.duration}s
          </Badge>
        </div>

        {/* Thumbnail */}
        <div className="aspect-[9/16] bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg overflow-hidden relative">
          {/* Mock thumbnail content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-2 text-white p-4">
              <div className="w-8 h-8 mx-auto bg-white/20 rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 ml-0.5" />
              </div>
              <p className="text-xs opacity-80 line-clamp-2">{scene.script.substring(0, 50)}...</p>
            </div>
          </div>

          {/* Play overlay */}
          {(isHovered || isPlaying) && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Button
                variant="ghost"
                size="sm"
                className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 border border-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  onPlay?.();
                }}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-white" />
                ) : (
                  <Play className="w-5 h-5 text-white ml-0.5" />
                )}
              </Button>
            </div>
          )}

          {/* Status indicators */}
          <div className="absolute top-2 right-2 flex space-x-1">
            {scene.hasVisual && (
              <div className="w-5 h-5 bg-secondary/80 rounded flex items-center justify-center">
                <ImageIcon className="w-3 h-3 text-white" />
              </div>
            )}
            {scene.hasAudio && (
              <div className="w-5 h-5 bg-accent/80 rounded flex items-center justify-center">
                <Mic className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
        </div>

        {/* Script Preview */}
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {scene.script}
          </p>
        </div>

        {/* Actions */}
        <div className={`flex items-center justify-between transition-opacity duration-200 ${
          isHovered || isActive ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              className="w-7 h-7 p-0 text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.stopPropagation();
                onToggleVisibility?.();
              }}
            >
              {scene.isVisible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-7 h-7 p-0 text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.stopPropagation();
                onDuplicate?.();
              }}
            >
              <Copy className="w-3 h-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-7 h-7 p-0 text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.();
              }}
            >
              <Settings className="w-3 h-3" />
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            className="w-7 h-7 p-0 text-muted-foreground hover:text-destructive"
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}