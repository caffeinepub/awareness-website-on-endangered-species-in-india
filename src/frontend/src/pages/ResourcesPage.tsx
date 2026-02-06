import { ExternalLink, BookOpen, Globe, FileText, Users, Shield } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const resources = [
  {
    icon: Globe,
    title: 'IUCN Red List',
    description: 'The International Union for Conservation of Nature maintains the most comprehensive global database of species conservation status.',
    url: 'https://www.iucnredlist.org/',
    category: 'Global Database'
  },
  {
    icon: Users,
    title: 'WWF India',
    description: 'World Wide Fund for Nature India works on wildlife conservation, habitat protection, and sustainable development across the country.',
    url: 'https://www.wwfindia.org/',
    category: 'Conservation NGO'
  },
  {
    icon: Shield,
    title: 'Ministry of Environment, Forest and Climate Change',
    description: 'Government of India\'s official ministry responsible for environmental policies, wildlife protection, and forest conservation.',
    url: 'https://moef.gov.in/',
    category: 'Government'
  },
  {
    icon: BookOpen,
    title: 'Wildlife Institute of India',
    description: 'Premier institution for wildlife research, training, and education, providing scientific support for conservation policies.',
    url: 'https://wii.gov.in/',
    category: 'Research Institute'
  },
  {
    icon: FileText,
    title: 'National Tiger Conservation Authority',
    description: 'Statutory body under MoEFCC for strengthening tiger conservation through Project Tiger and related initiatives.',
    url: 'https://ntca.gov.in/',
    category: 'Government Authority'
  },
  {
    icon: Globe,
    title: 'Wildlife Protection Society of India',
    description: 'Leading organization combating wildlife crime and supporting enforcement agencies in protecting India\'s wildlife.',
    url: 'https://www.wpsi-india.org/',
    category: 'Conservation NGO'
  },
  {
    icon: Users,
    title: 'Bombay Natural History Society',
    description: 'One of India\'s oldest conservation organizations, conducting research and conservation programs across the country.',
    url: 'https://www.bnhs.org/',
    category: 'Research & Conservation'
  },
  {
    icon: Shield,
    title: 'Wildlife Crime Control Bureau',
    description: 'Government body established to combat organized wildlife crime in India and coordinate enforcement efforts.',
    url: 'https://wccb.gov.in/',
    category: 'Government Authority'
  }
];

export default function ResourcesPage() {
  return (
    <div className="container py-8 md:py-12 px-4">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
          Resources & References
        </h1>
        <p className="text-lg text-muted-foreground">
          Explore trusted organizations, databases, and institutions working to protect India's endangered species. These resources provide reliable information and opportunities to get involved.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
        {resources.map((resource, index) => {
          const Icon = resource.icon;
          return (
            <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Icon className="h-8 w-8 text-primary" />
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
                    {resource.category}
                  </span>
                </div>
                <CardTitle className="text-xl mt-3">{resource.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {resource.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    Visit Website
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-16 max-w-3xl mx-auto">
        <Card className="bg-muted/30">
          <CardHeader>
            <CardTitle className="text-xl">Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed">
            <p>
              These organizations represent just a fraction of the dedicated groups working to protect India's wildlife. Many local and regional organizations also play crucial roles in conservation efforts.
            </p>
            <p>
              When supporting conservation organizations, research their work, transparency, and impact. Look for groups with clear missions, measurable outcomes, and ethical practices.
            </p>
            <p className="font-medium">
              For emergency wildlife situations or to report wildlife crimes, contact your local forest department or the Wildlife Crime Control Bureau.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
