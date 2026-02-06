import { Heart, Users, BookOpen, Share2, DollarSign, TreePine } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const actions = [
  {
    icon: BookOpen,
    title: 'Educate Yourself and Others',
    description: 'Learn about endangered species and share knowledge with your community. Awareness is the foundation of conservation action.',
    tips: [
      'Read books and articles about Indian wildlife',
      'Watch documentaries about conservation efforts',
      'Share information on social media responsibly',
      'Teach children about the importance of biodiversity'
    ]
  },
  {
    icon: DollarSign,
    title: 'Support Conservation Organizations',
    description: 'Contribute to reputable wildlife conservation groups working on the ground to protect endangered species and their habitats.',
    tips: [
      'Donate to established conservation NGOs',
      'Adopt an animal through wildlife programs',
      'Participate in fundraising events',
      'Consider monthly recurring donations'
    ]
  },
  {
    icon: Users,
    title: 'Volunteer Your Time',
    description: 'Get involved directly by volunteering with local conservation projects, wildlife surveys, or awareness campaigns.',
    tips: [
      'Join local wildlife conservation groups',
      'Participate in citizen science projects',
      'Help with habitat restoration activities',
      'Volunteer at wildlife education centers'
    ]
  },
  {
    icon: TreePine,
    title: 'Practice Sustainable Living',
    description: 'Make daily choices that reduce your environmental impact and help preserve natural habitats for wildlife.',
    tips: [
      'Reduce plastic use and waste generation',
      'Choose sustainable and eco-friendly products',
      'Support businesses with ethical practices',
      'Conserve water and energy at home'
    ]
  },
  {
    icon: Share2,
    title: 'Be a Responsible Tourist',
    description: 'When visiting wildlife areas, follow ethical guidelines that prioritize animal welfare and habitat protection.',
    tips: [
      'Choose eco-certified tour operators',
      'Maintain safe distances from wildlife',
      'Never feed or disturb wild animals',
      'Respect park rules and regulations'
    ]
  },
  {
    icon: Heart,
    title: 'Advocate for Wildlife Protection',
    description: 'Use your voice to support policies and initiatives that protect endangered species and their habitats.',
    tips: [
      'Support wildlife-friendly legislation',
      'Report wildlife crimes to authorities',
      'Participate in public consultations',
      'Encourage local leaders to prioritize conservation'
    ]
  }
];

export default function HowToHelpPage() {
  return (
    <div className="container py-8 md:py-12 px-4">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
          How You Can Help
        </h1>
        <p className="text-lg text-muted-foreground">
          Every individual can make a difference in wildlife conservation. Here are practical ways you can contribute to protecting India's endangered species.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <Icon className="h-10 w-10 text-primary mb-3" />
                <CardTitle className="text-xl">{action.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {action.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {action.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-1">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-16 max-w-3xl mx-auto">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl">Remember</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-relaxed">
            <p>
              Conservation is a collective effort. While individual actions matter, systemic change requires community involvement and policy support.
            </p>
            <p>
              Start with small, consistent actions and gradually expand your involvement. Every step toward wildlife protection counts, no matter how small it may seem.
            </p>
            <p className="font-medium text-primary">
              Together, we can ensure that India's magnificent wildlife thrives for generations to come.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
