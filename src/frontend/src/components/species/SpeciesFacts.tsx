import { MapPin, Home } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Species } from '../../data/species';

interface SpeciesFactsProps {
  species: Species;
}

export default function SpeciesFacts({ species }: SpeciesFactsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            Region
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{species.region}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Home className="h-4 w-4 text-primary" />
            Habitat
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{species.habitat}</p>
        </CardContent>
      </Card>
    </div>
  );
}
