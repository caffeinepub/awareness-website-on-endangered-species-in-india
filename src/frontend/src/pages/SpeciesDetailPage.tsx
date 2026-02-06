import { useParams, Link } from '@tanstack/react-router';
import { getSpeciesById } from '../data/species';
import { ArrowLeft, MapPin, AlertTriangle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import SpeciesFacts from '../components/species/SpeciesFacts';

export default function SpeciesDetailPage() {
  const { speciesId } = useParams({ strict: false });
  const species = getSpeciesById(speciesId as string);

  if (!species) {
    return (
      <div className="container py-12 px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Species Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The species you're looking for doesn't exist.
          </p>
          <Button asChild>
            <Link to="/species">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Directory
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const statusColors = {
    'Critically Endangered': 'destructive',
    'Endangered': 'secondary',
    'Vulnerable': 'default'
  } as const;

  return (
    <div className="container py-8 md:py-12 px-4">
      <Button asChild variant="ghost" className="mb-6">
        <Link to="/species">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Directory
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
            <img
              src={species.image}
              alt={`${species.name} in its natural habitat`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Details Section */}
        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-3xl md:text-4xl font-display font-bold">
                {species.name}
              </h1>
              <Badge variant={statusColors[species.status]}>
                {species.status}
              </Badge>
            </div>
            <p className="text-lg text-muted-foreground italic">
              {species.scientificName}
            </p>
          </div>

          <p className="text-base leading-relaxed">{species.summary}</p>

          <SpeciesFacts species={species} />

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Major Threats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {species.threats.map((threat, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <span className="text-muted-foreground mt-1">•</span>
                    <span>{threat}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Conservation Efforts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{species.conservationNotes}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
