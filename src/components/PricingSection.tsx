import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, Zap, Crown, Building } from 'lucide-react';

export function PricingSection() {
  const plans = [
    {
      name: 'Free',
      icon: Zap,
      price: '$0',
      period: 'forever',
      description: 'Perfect for trying out the platform',
      badge: null,
      features: [
        '5 videos per month',
        'Basic AI summarization',
        'Standard TTS voices',
        '720p export quality',
        'Watermarked videos',
        'Community support'
      ],
      limitations: [
        'No batch processing',
        'No priority queue',
        'No team features',
        'No analytics'
      ],
      cta: 'Get Started Free',
      popular: false
    },
    {
      name: 'Pro',
      icon: Crown,
      price: '$29',
      period: 'per month',
      description: 'For content creators and professionals',
      badge: 'Most Popular',
      features: [
        '100 videos per month',
        'Advanced AI summarization',
        'Premium TTS voices (Eleven Labs)',
        '1080p export quality',
        'No watermarks',
        'Batch processing up to 10 files',
        'Priority processing queue',
        'Advanced scene editor',
        'Custom branding',
        'Email support'
      ],
      limitations: [],
      cta: 'Start Pro Trial',
      popular: true
    },
    {
      name: 'Enterprise',
      icon: Building,
      price: 'Custom',
      period: 'contact sales',
      description: 'For teams and organizations',
      badge: 'Best Value',
      features: [
        'Unlimited videos',
        'Custom AI model training',
        'All premium TTS voices',
        '4K export quality',
        'Custom branding & themes',
        'Unlimited batch processing',
        'Dedicated processing queue',
        'Team collaboration tools',
        'Advanced analytics & reporting',
        'API access',
        'Custom integrations',
        'Dedicated account manager',
        '24/7 priority support'
      ],
      limitations: [],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  const features = [
    {
      category: 'Video Generation',
      items: [
        { name: 'Document Processing', free: 'PDF, TXT only', pro: 'All formats + URLs', enterprise: 'All formats + API' },
        { name: 'Video Quality', free: '720p', pro: '1080p', enterprise: '4K' },
        { name: 'Export Formats', free: 'MP4 (9:16)', pro: 'Multiple formats', enterprise: 'All formats + custom' },
        { name: 'Watermark', free: 'Yes', pro: 'No', enterprise: 'No' }
      ]
    },
    {
      category: 'AI Features',
      items: [
        { name: 'AI Summarization', free: 'Basic', pro: 'Advanced', enterprise: 'Custom models' },
        { name: 'TTS Voices', free: 'Standard (Google)', pro: 'Premium (Eleven Labs)', enterprise: 'All + custom voices' },
        { name: 'Visual Generation', free: 'Stock images', pro: 'Stock + AI images', enterprise: 'All + custom training' },
        { name: 'Scene Auto-Generation', free: '✓', pro: '✓', enterprise: '✓' }
      ]
    },
    {
      category: 'Collaboration & Management',
      items: [
        { name: 'Team Members', free: '1', pro: '5', enterprise: 'Unlimited' },
        { name: 'Project Sharing', free: '✗', pro: '✓', enterprise: '✓' },
        { name: 'Version Control', free: '✗', pro: '✓', enterprise: '✓' },
        { name: 'Analytics', free: 'Basic', pro: 'Advanced', enterprise: 'Enterprise' }
      ]
    }
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground">
            Choose the perfect plan for your needs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Start free and scale as you grow. All plans include our core AI-powered 
            video generation features.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${
                plan.popular 
                  ? 'ring-2 ring-secondary shadow-xl shadow-secondary/20 scale-105' 
                  : 'hover:shadow-lg transition-shadow duration-300'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-secondary text-white px-4 py-1">
                    {plan.badge}
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center space-y-4 pt-8">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center">
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                
                <div>
                  <CardTitle className="text-2xl font-bold text-foreground mb-2">
                    {plan.name}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm">
                    {plan.description}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-muted-foreground">
                        /{plan.period}
                      </span>
                    )}
                  </div>
                  {plan.name === 'Pro' && (
                    <p className="text-sm text-muted-foreground">
                      $290 billed annually (save 17%)
                    </p>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary/90' 
                      : 'bg-secondary hover:bg-secondary/90'
                  }`}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Features included:</h4>
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Detailed Feature Comparison
            </h3>
            <p className="text-muted-foreground">
              Compare all features across our plans to find the best fit for your workflow.
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-full space-y-8">
              {features.map((category, categoryIndex) => (
                <div key={categoryIndex} className="space-y-4">
                  <h4 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                    {category.category}
                  </h4>
                  
                  <div className="grid grid-cols-4 gap-4">
                    {/* Header */}
                    <div className="font-medium text-muted-foreground">Feature</div>
                    <div className="font-medium text-muted-foreground text-center">Free</div>
                    <div className="font-medium text-muted-foreground text-center">Pro</div>
                    <div className="font-medium text-muted-foreground text-center">Enterprise</div>
                    
                    {/* Feature rows */}
                    {category.items.map((item, itemIndex) => (
                      <div key={`item-${categoryIndex}-${itemIndex}`} className="contents">
                        <div className="text-sm text-foreground py-2">
                          {item.name}
                        </div>
                        <div className="text-sm text-muted-foreground text-center py-2">
                          {item.free}
                        </div>
                        <div className="text-sm text-muted-foreground text-center py-2">
                          {item.pro}
                        </div>
                        <div className="text-sm text-muted-foreground text-center py-2">
                          {item.enterprise}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                question: 'Can I upgrade or downgrade my plan anytime?',
                answer: 'Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades take effect at the next billing cycle.'
              },
              {
                question: 'What happens to my videos if I cancel?',
                answer: 'Your videos remain accessible for 30 days after cancellation. We recommend downloading them before the grace period ends.'
              },
              {
                question: 'Do you offer refunds?',
                answer: 'We offer a 30-day money-back guarantee for all paid plans. Contact support for assistance with refunds.'
              },
              {
                question: 'Is there a limit on video length?',
                answer: 'Videos are optimized for 30-90 seconds for social media. Enterprise plans can create longer videos up to 5 minutes.'
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6">
                <h4 className="font-semibold text-foreground mb-3">{faq.question}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}