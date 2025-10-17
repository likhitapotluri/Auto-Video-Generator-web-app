import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { VideoPreview } from './VideoPreview';
import { SceneCard } from './SceneCard';
import { 
  ArrowLeft,
  Save,
  Download,
  Play,
  Plus,
  Settings,
  Undo,
  Redo,
  Edit3,
  Volume2,
  Image as ImageIcon,
  Subtitles,
  Music,
  Wand2,
  Eye,
  Share2
} from 'lucide-react';

interface Scene {
  id: string;
  title: string;
  duration: number;
  thumbnail: string;
  script: string;
  hasVisual: boolean;
  hasAudio: boolean;
  isVisible: boolean;
}

export function Editor() {
  const [activeScene, setActiveScene] = useState('1');
  const [isPlaying, setIsPlaying] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  const [projectSettings, setProjectSettings] = useState({
    title: 'Machine Learning Fundamentals',
    language: 'en',
    targetLength: 60,
    voice: 'sarah',
    music: 'corporate'
  });

  const [scenes] = useState<Scene[]>([
    {
      id: '1',
      title: 'Introduction',
      duration: 8,
      thumbnail: '',
      script: 'Welcome to our comprehensive guide on machine learning fundamentals. Today we\'ll explore the core concepts that power modern AI systems.',
      hasVisual: true,
      hasAudio: true,
      isVisible: true
    },
    {
      id: '2', 
      title: 'What is ML?',
      duration: 12,
      thumbnail: '',
      script: 'Machine learning is a subset of artificial intelligence that enables computers to learn and improve from experience without being explicitly programmed.',
      hasVisual: true,
      hasAudio: true,
      isVisible: true
    },
    {
      id: '3',
      title: 'Types of Learning',
      duration: 15,
      thumbnail: '',
      script: 'There are three main types of machine learning: supervised learning, unsupervised learning, and reinforcement learning. Each serves different purposes.',
      hasVisual: true,
      hasAudio: true,
      isVisible: true
    },
    {
      id: '4',
      title: 'Applications',
      duration: 10,
      thumbnail: '',
      script: 'Machine learning powers everything from recommendation systems to autonomous vehicles, transforming industries worldwide.',
      hasVisual: true,
      hasAudio: true,
      isVisible: true
    }
  ]);

  const currentScene = scenes.find(s => s.id === activeScene);

  const handleExport = () => {
    setIsExporting(true);
    setExportProgress(0);
    
    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <div className="h-16 bg-card/50 backdrop-blur-sm border-b border-border flex items-center justify-between px-6">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
              <Undo className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
              <Redo className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="text-xs">
            Auto-saved 2 mins ago
          </Badge>
          <Button variant="ghost" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button variant="outline" size="sm">
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button 
            size="sm" 
            className="bg-primary hover:bg-primary/90"
            onClick={handleExport}
            disabled={isExporting}
          >
            <Download className="w-4 h-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export MP4'}
          </Button>
        </div>
      </div>

      {/* Export Progress */}
      {isExporting && (
        <div className="bg-secondary/10 border-b border-secondary/20 px-6 py-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Exporting Video</span>
            <span className="text-sm text-muted-foreground">{exportProgress}%</span>
          </div>
          <Progress value={exportProgress} className="h-2" />
        </div>
      )}

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Scenes & Project */}
        <div className="w-80 bg-card/30 border-r border-border flex flex-col">
          <div className="p-6 space-y-6">
            {/* Project Metadata */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Project Settings</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select value={projectSettings.language} onValueChange={(value) => 
                    setProjectSettings(prev => ({ ...prev, language: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Target Length</Label>
                  <Select value={projectSettings.targetLength.toString()} onValueChange={(value) => 
                    setProjectSettings(prev => ({ ...prev, targetLength: parseInt(value) }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 seconds</SelectItem>
                      <SelectItem value="60">60 seconds</SelectItem>
                      <SelectItem value="90">90 seconds</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Project Title</Label>
                <Input 
                  value={projectSettings.title} 
                  onChange={(e) => setProjectSettings(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
            </div>

            <Separator />

            {/* Scene List Header */}
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Scenes</h3>
              <Button size="sm" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add Scene
              </Button>
            </div>
          </div>

          {/* Scene List */}
          <ScrollArea className="flex-1 px-6 pb-6">
            <div className="space-y-4">
              {scenes.map((scene) => (
                <SceneCard
                  key={scene.id}
                  scene={scene}
                  isActive={activeScene === scene.id}
                  isPlaying={isPlaying && activeScene === scene.id}
                  onPlay={() => setIsPlaying(!isPlaying)}
                  onEdit={() => setActiveScene(scene.id)}
                />
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Center Panel - Video Preview */}
        <div className="flex-1 flex flex-col bg-muted/20">
          {/* Preview Header */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h2 className="text-xl font-semibold text-foreground">
                  {currentScene?.title || 'Scene Preview'}
                </h2>
                <Badge variant="secondary">Scene {activeScene}</Badge>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Settings className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Preview Area */}
          <div className="flex-1 flex items-center justify-center p-8">
            <VideoPreview className="max-w-sm" />
          </div>

          {/* Timeline */}
          <div className="h-20 bg-card/50 border-t border-border p-4">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                <Play className="w-4 h-4" />
              </Button>
              <div className="flex-1 bg-muted rounded-full h-2 relative">
                <div className="absolute left-0 top-0 h-full bg-secondary rounded-full w-1/3" />
                <div className="absolute left-1/3 top-1/2 w-4 h-4 bg-secondary rounded-full -translate-y-1/2 shadow-lg" />
              </div>
              <span className="text-sm text-muted-foreground min-w-[60px]">15s / 45s</span>
            </div>
          </div>
        </div>

        {/* Right Panel - Scene Properties */}
        <div className="w-80 bg-card/30 border-l border-border">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Scene Properties</h3>
                <Button size="sm" variant="outline">
                  <Wand2 className="w-4 h-4 mr-2" />
                  AI Enhance
                </Button>
              </div>

              <Tabs defaultValue="script" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="script">Script</TabsTrigger>
                  <TabsTrigger value="visual">Visual</TabsTrigger>
                  <TabsTrigger value="audio">Audio</TabsTrigger>
                </TabsList>

                <TabsContent value="script" className="space-y-4 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Script Editor</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Textarea
                        value={currentScene?.script || ''}
                        onChange={(e) => {
                          // Handle script change - you can update state here if needed
                          console.log('Script updated:', e.target.value);
                        }}
                        className="min-h-[120px] resize-none"
                        placeholder="Enter your script..."
                      />
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>150 characters</span>
                        <span>~8 seconds</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit3 className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Wand2 className="w-4 h-4 mr-2" />
                          AI Rewrite
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="visual" className="space-y-4 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Visual Content</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Visual Source</Label>
                        <Select defaultValue="stock">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="stock">Stock Images</SelectItem>
                            <SelectItem value="ai">AI Generated</SelectItem>
                            <SelectItem value="upload">Upload Custom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button variant="outline" className="w-full">
                        <ImageIcon className="w-4 h-4 mr-2" />
                        Browse Media Library
                      </Button>
                      <div className="space-y-2">
                        <Label>Animation</Label>
                        <Select defaultValue="fade">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fade">Fade In/Out</SelectItem>
                            <SelectItem value="slide">Slide</SelectItem>
                            <SelectItem value="zoom">Zoom</SelectItem>
                            <SelectItem value="none">None</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="audio" className="space-y-4 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Voice & Audio</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>TTS Voice</Label>
                        <Select value={projectSettings.voice} onValueChange={(value) => 
                          setProjectSettings(prev => ({ ...prev, voice: value }))
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="sarah">Sarah (Female, Professional)</SelectItem>
                            <SelectItem value="david">David (Male, Warm)</SelectItem>
                            <SelectItem value="emma">Emma (Female, Energetic)</SelectItem>
                            <SelectItem value="james">James (Male, Authoritative)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button variant="outline" className="w-full">
                        <Volume2 className="w-4 h-4 mr-2" />
                        Preview Voice
                      </Button>
                      <div className="space-y-2">
                        <Label>Background Music</Label>
                        <Select value={projectSettings.music} onValueChange={(value) => 
                          setProjectSettings(prev => ({ ...prev, music: value }))
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="corporate">Corporate</SelectItem>
                            <SelectItem value="upbeat">Upbeat</SelectItem>
                            <SelectItem value="ambient">Ambient</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Subtitles className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Subtitles: Auto-generated</span>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}