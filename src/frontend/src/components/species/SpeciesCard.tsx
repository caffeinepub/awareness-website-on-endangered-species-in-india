import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Species } from '../../data/species';

interface SpeciesCardProps {
  species: Species;
}

export default function SpeciesCard({ species }: SpeciesCardProps) {
  const statusColors = {
    'Critically Endangered': 'destructive',
    'Endangered': 'secondary',
    'Vulnerable': 'default'
  } as const;

  return (
    <Link 
      to="/species/$speciesId" 
      params={{ speciesId: species.id }}
      className="block group"
    >
      <Card className="h-full overflow-hidden border-2 hover:border-primary/50 transition-all hover:shadow-soft">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={species.image}
            alt={`${species.name} in natural habitat`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3">
            <Badge variant={statusColors[species.status]} className="shadow-sm">
              {species.status}
            </Badge>
          </div>
        </div>
        <CardHeader className="pb-3">
          <CardTitle className="text-xl group-hover:text-primary transition-colors">
            {species.name}
          </CardTitle>
          <CardDescription className="text-xs italic">
            {species.scientificName}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {species.summary}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
