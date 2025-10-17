import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { VideoPreview } from './components/VideoPreview';
import { DocumentUploader } from './components/DocumentUploader';
import { FeatureCard } from './components/FeatureCard';
import { Footer } from './components/Footer';
import { PricingSection } from './components/PricingSection';
import { Editor } from './components/Editor';
import { Dashboard } from './components/Dashboard';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Card, CardContent } from './components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { 
  Upload, 
  FileText, 
  Link, 
  Bot, 
  Edit3, 
  Layers, 
  Mic, 
  Download, 
  Subtitles, 
  Globe,
  ArrowRight,
  Play,
  Users,
  GraduationCap,
  Briefcase,
  CheckCircle,
  Home,
  Settings,
  BarChart3,
  CreditCard,
  LogIn,
  UserPlus
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('landing');

  // Toggle dark mode class on document
  if (darkMode) {
    document.documentElement.classList.add('dark');
  } else {    document.documentElement.classList.remove('dark');
  }

  const features = [
    {
      icon: Upload,
      title: 'Upload Formats',
      description: 'Support for PDF, TXT, DOC files and direct URL input with batch processing capabilities.'
    },
    {
      icon: Bot,
      title: 'AI Summarization',
      description: 'Advanced AI automatically extracts key points and creates concise, engaging summaries.'
    },
    {
      icon: Edit3,
      title: 'Script Editor',
      description: 'Full-featured editor to customize and refine your video script before generation.'
    },
    {
      icon: Layers,
      title: 'Scene Composer',
      description: 'Drag-and-drop scene management with visual previews and animation presets.'
    },
    {
      icon: FileText,
      title: 'Stock + AI Visuals',
      description: 'Access to premium stock imagery and AI-generated visuals that match your content.'
    },
    {
      icon: Mic,
      title: 'TTS Voices',
      description: 'Professional text-to-speech with Eleven Labs, Google, and Amazon Polly integration.'
    },
    {
      icon: Download,
      title: 'Export & Share',
      description: 'Export 9:16 MP4 videos optimized for Instagram, TikTok, and YouTube Shorts.'
    },
    {
      icon: Subtitles,
      title: 'Multi-language',
      description: 'Automatic subtitle generation and support for 25+ languages with accurate timing.'
    }
  ];

  const howItWorksSteps = [
    {
      step: '1',
      title: 'Upload',
      description: 'Drop your PDF, TXT file, or paste a URL. Our system accepts technical documents, articles, and research papers.',
      icon: Upload
    },
    {
      step: '2', 
      title: 'Auto-Summarize & Script',
      description: 'AI analyzes your content, extracts key points, and generates an engaging script optimized for video format.',
      icon: Bot
    },
    {
      step: '3',
      title: 'Generate & Export',
      description: 'Create your video with professional visuals, voiceover, and subtitles. Export as 9:16 MP4 ready for social media.',
      icon: Download
    }
  ];

  const useCases = [
    {
      icon: Users,
      title: 'Content Creators',
      description: 'Transform blog posts and articles into engaging vertical videos for TikTok, Instagram Reels, and YouTube Shorts.',
      features: ['Batch processing', 'Social media optimization', 'Trending templates']
    },
    {
      icon: GraduationCap,
      title: 'Students & Educators', 
      description: 'Convert research papers, study materials, and textbook chapters into digestible video summaries.',
      features: ['Academic templates', 'Citation support', 'Multi-language output']
    },
    {
      icon: Briefcase,
      title: 'Professionals',
      description: 'Turn technical documentation, reports, and whitepapers into compelling presentations and training materials.',
      features: ['Professional themes', 'Brand customization', 'Team collaboration']
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />
      
      {/* Page Navigation Tabs for Demo */}
      <div className="bg-card/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={currentPage} onValueChange={setCurrentPage} className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:w-fit lg:grid-cols-6 bg-transparent border-b-0">
              <TabsTrigger value="landing" className="flex items-center space-x-2 data-[state=active]:bg-background">
                <Home className="w-4 h-4" />
                <span>Landing</span>
              </TabsTrigger>
              <TabsTrigger value="pricing" className="flex items-center space-x-2 data-[state=active]:bg-background">
                <CreditCard className="w-4 h-4" />
                <span>Pricing</span>
              </TabsTrigger>
              <TabsTrigger value="editor" className="flex items-center space-x-2 data-[state=active]:bg-background">
                <Settings className="w-4 h-4" />
                <span>Editor</span>
              </TabsTrigger>
              <TabsTrigger value="dashboard" className="flex items-center space-x-2 data-[state=active]:bg-background">
                <BarChart3 className="w-4 h-4" />
                <span>Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="login" className="flex items-center space-x-2 data-[state=active]:bg-background">
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </TabsTrigger>
              <TabsTrigger value="signup" className="flex items-center space-x-2 data-[state=active]:bg-background">
                <UserPlus className="w-4 h-4" />
                <span>Sign Up</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="landing" className="mt-0">
        {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-background to-accent/5" />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Trust Strip */}
              <div className="flex flex-wrap gap-3">
                <Badge variant="secondary" className="px-3 py-1">
                  ⚡ 30–90s videos
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  🌍 Multi-language TTS
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  📱 Export MP4 (9:16)
                </Badge>
              </div>

              {/* Headline */}
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Turn technical documents into short, shareable videos — instantly.
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                  Upload PDFs, TXT, or a URL. Auto-summarize, generate scripts, add AI voice and visuals, 
                  and export vertical MP4 videos for social.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-3">
                  Upload a Document
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="px-8 py-3">
                  <Play className="mr-2 w-5 h-5" />
                  Try a Demo
                </Button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  <span>Trusted by 10,000+ creators</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  <span>50M+ videos generated</span>
                </div>
              </div>
            </div>

            {/* Right Column - Interactive Demo */}
            <div className="relative">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Video Preview */}
                <div className="relative">
                  <VideoPreview className="w-full max-w-[280px] mx-auto" />
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-secondary rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-white text-xs font-bold">AI</span>
                  </div>
                </div>

                {/* Document Uploader */}
                <div className="flex items-center">
                  <DocumentUploader />
                </div>
              </div>

              {/* Floating elements for visual interest */}
              <div className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-full blur-xl" />
              <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section id="features" className="py-20 lg:py-32 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
              Everything you need to create professional videos
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From document upload to video export, our AI-powered platform handles every step 
              of the video creation process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
              How it works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create professional videos in minutes with our simple three-step process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorksSteps.map((step, index) => (
              <Card key={index} className="relative bg-card/50 backdrop-blur-sm border-border hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8 text-center space-y-6">
                  {/* Step Number */}
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {step.step}
                  </div>
                  
                  {/* Icon */}
                  <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-lg flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-secondary" />
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </CardContent>

                {/* Connection Line */}
                {index < howItWorksSteps.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 w-8 h-px bg-gradient-to-r from-secondary to-accent transform -translate-y-1/2" />
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 lg:py-32 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
              Perfect for every use case
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Whether you're creating content, studying, or presenting to colleagues, 
              Auto-Video Generator adapts to your needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border-border hover:shadow-lg hover:shadow-secondary/10 transition-all duration-300 group">
                <CardContent className="p-8 space-y-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <useCase.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-foreground">{useCase.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{useCase.description}</p>
                  </div>

                  <div className="space-y-2">
                    {useCase.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-secondary" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-background to-accent/10" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
            Ready to transform your documents?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of creators who are already using Auto-Video Generator to create 
            engaging video content from their technical documents.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-3">
              Upload a Document
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-3">
              View Pricing
            </Button>
          </div>
        </div>
      </section>
            </TabsContent>

            <TabsContent value="pricing" className="mt-0">
              <PricingSection />
            </TabsContent>

            <TabsContent value="editor" className="mt-0">
              <Editor />
            </TabsContent>

            <TabsContent value="dashboard" className="mt-0">
              <Dashboard />
            </TabsContent>

            <TabsContent value="login" className="mt-0">
              <Login />
            </TabsContent>

            <TabsContent value="signup" className="mt-0">
              <Signup />
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
}