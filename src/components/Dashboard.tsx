import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import { 
  Plus, 
  Play, 
  Settings, 
  Trash2, 
  Download, 
  Share2, 
  Copy,
  MoreHorizontal,
  Calendar,
  Clock,
  Eye,
  TrendingUp,
  Users,
  Video,
  Upload,
  BarChart3,
  User,
  CreditCard,
  Key
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

interface Project {
  id: string;
  title: string;
  thumbnail: string;
  duration: number;
  createdAt: string;
  lastEdited: string;
  status: 'draft' | 'processing' | 'completed' | 'error';
  views?: number;
  exports: number;
}

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('projects');
  
  const [projects] = useState<Project[]>([
    {
      id: '1',
      title: 'Machine Learning Fundamentals',
      thumbnail: '',
      duration: 45,
      createdAt: '2025-01-15',
      lastEdited: '2 hours ago',
      status: 'completed',
      views: 1250,
      exports: 3
    },
    {
      id: '2', 
      title: 'React Best Practices Guide',
      thumbnail: '',
      duration: 62,
      createdAt: '2025-01-14',
      lastEdited: '1 day ago',
      status: 'processing',
      exports: 0
    },
    {
      id: '3',
      title: 'Cloud Computing Overview',
      thumbnail: '',
      duration: 38,
      createdAt: '2025-01-12',
      lastEdited: '3 days ago',
      status: 'draft',
      exports: 1
    },
    {
      id: '4',
      title: 'Data Science Workflow',
      thumbnail: '',
      duration: 55,
      createdAt: '2025-01-10',
      lastEdited: '5 days ago',
      status: 'completed',
      views: 890,
      exports: 2
    }
  ]);

  const stats = {
    totalProjects: projects.length,
    totalViews: projects.reduce((sum, p) => sum + (p.views || 0), 0),
    totalExports: projects.reduce((sum, p) => sum + p.exports, 0),
    completedProjects: projects.filter(p => p.status === 'completed').length
  };

  const usage = {
    videosThisMonth: 12,
    videosLimit: 100,
    storageUsed: 2.4,
    storageLimit: 10
  };

  const getStatusBadge = (status: Project['status']) => {
    const variants = {
      draft: { variant: 'outline' as const, text: 'Draft' },
      processing: { variant: 'secondary' as const, text: 'Processing' },
      completed: { variant: 'default' as const, text: 'Completed' },
      error: { variant: 'destructive' as const, text: 'Error' }
    };
    
    const config = variants[status];
    return <Badge variant={config.variant}>{config.text}</Badge>;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src="" />
                <AvatarFallback className="bg-secondary text-white">JD</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Welcome back, John</h1>
                <p className="text-muted-foreground">Let's create something amazing today</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <Upload className="w-4 h-4 mr-2" />
                Import Project
              </Button>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 lg:w-fit lg:grid-cols-4">
            <TabsTrigger value="projects" className="flex items-center space-x-2">
              <Video className="w-4 h-4" />
              <span>Projects</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="account" className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Account</span>
            </TabsTrigger>
            <TabsTrigger value="billing" className="flex items-center space-x-2">
              <CreditCard className="w-4 h-4" />
              <span>Billing</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-8">
            {/* Usage Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
                  <Video className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalProjects}</div>
                  <p className="text-xs text-muted-foreground">
                    {usage.videosThisMonth} created this month
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    <TrendingUp className="inline w-3 h-3 mr-1" />
                    +12% from last month
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Exports</CardTitle>
                  <Download className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalExports}</div>
                  <p className="text-xs text-muted-foreground">
                    Across all projects
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Usage This Month</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{usage.videosThisMonth}/{usage.videosLimit}</div>
                  <Progress value={(usage.videosThisMonth / usage.videosLimit) * 100} className="mt-2" />
                </CardContent>
              </Card>
            </div>

            {/* Project Grid */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">Recent Projects</h2>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    Sort by: Recent
                  </Button>
                </div>
              </div>

              {projects.length === 0 ? (
                <Card className="p-12 text-center">
                  <div className="space-y-4">
                    <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                      <Video className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">No projects yet</h3>
                      <p className="text-muted-foreground">Upload a document to get started.</p>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Project
                    </Button>
                  </div>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map((project) => (
                    <Card key={project.id} className="group hover:shadow-lg transition-all duration-200">
                      <CardContent className="p-0">
                        {/* Thumbnail */}
                        <div className="aspect-video bg-gradient-to-br from-secondary/20 to-accent/20 rounded-t-lg relative overflow-hidden">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center space-y-2">
                              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                <Play className="w-6 h-6 text-white ml-0.5" />
                              </div>
                              <p className="text-white text-sm font-medium">{project.duration}s</p>
                            </div>
                          </div>
                          
                          {/* Overlay Actions */}
                          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="w-8 h-8 p-0 bg-black/20 hover:bg-black/30">
                                  <MoreHorizontal className="w-4 h-4 text-white" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Play className="w-4 h-4 mr-2" />
                                  Preview
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Copy className="w-4 h-4 mr-2" />
                                  Duplicate
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Download className="w-4 h-4 mr-2" />
                                  Export
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Share2 className="w-4 h-4 mr-2" />
                                  Share
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>

                          {/* Status Badge */}
                          <div className="absolute bottom-3 left-3">
                            {getStatusBadge(project.status)}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-4 space-y-3">
                          <div className="space-y-1">
                            <h3 className="font-semibold text-foreground line-clamp-1">
                              {project.title}
                            </h3>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-1">
                                <Clock className="w-3 h-3" />
                                <span>{project.lastEdited}</span>
                              </div>
                              {project.views && (
                                <div className="flex items-center space-x-1">
                                  <Eye className="w-3 h-3" />
                                  <span>{project.views} views</span>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="outline">
                                <Settings className="w-4 h-4 mr-2" />
                                Edit
                              </Button>
                              {project.status === 'completed' && (
                                <Button size="sm" className="bg-secondary hover:bg-secondary/90">
                                  <Download className="w-4 h-4 mr-2" />
                                  Export
                                </Button>
                              )}
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {project.exports} exports
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Video Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Average View Duration</span>
                      <span className="font-medium">32s</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Completion Rate</span>
                      <span className="font-medium">74%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Average Export Time</span>
                      <span className="font-medium">2.3 minutes</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Videos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {projects
                      .filter(p => p.views)
                      .sort((a, b) => (b.views || 0) - (a.views || 0))
                      .slice(0, 3)
                      .map((project, index) => (
                        <div key={project.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                          <div className="flex items-center space-x-3">
                            <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                            <span className="text-sm font-medium text-foreground line-clamp-1">
                              {project.title}
                            </span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {project.views} views
                          </span>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="account" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-secondary text-white text-xl">JD</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">John Doe</h3>
                    <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                    <Button size="sm" variant="outline">Change Avatar</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing" className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Current Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-foreground">Pro Plan</h3>
                    <p className="text-sm text-muted-foreground">$29/month • Next billing: Feb 15, 2025</p>
                  </div>
                  <Button variant="outline">Manage Plan</Button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Videos this month</span>
                      <span className="text-sm font-medium">{usage.videosThisMonth}/{usage.videosLimit}</span>
                    </div>
                    <Progress value={(usage.videosThisMonth / usage.videosLimit) * 100} />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Storage used</span>
                      <span className="text-sm font-medium">{usage.storageUsed}GB/{usage.storageLimit}GB</span>
                    </div>
                    <Progress value={(usage.storageUsed / usage.storageLimit) * 100} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}