import { useState, useMemo } from 'react';
import { speciesData } from '../data/species';
import SpeciesCard from '../components/species/SpeciesCard';
import DirectoryFilters from '../components/species/DirectoryFilters';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SpeciesDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');

  const filteredSpecies = useMemo(() => {
    return speciesData.filter((species) => {
      const matchesSearch = species.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           species.scientificName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || species.status === statusFilter;
      const matchesRegion = regionFilter === 'all' || species.region.includes(regionFilter);
      
      return matchesSearch && matchesStatus && matchesRegion;
    });
  }, [searchQuery, statusFilter, regionFilter]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setRegionFilter('all');
  };

  const hasActiveFilters = searchQuery !== '' || statusFilter !== 'all' || regionFilter !== 'all';

  return (
    <div className="container py-8 md:py-12 px-4">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">
          Endangered Species Directory
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Explore India's endangered wildlife. Learn about their habitats, threats, and ongoing conservation efforts.
        </p>
      </div>

      <DirectoryFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        regionFilter={regionFilter}
        onRegionChange={setRegionFilter}
      />

      {filteredSpecies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No species found</h3>
          <p className="text-muted-foreground mb-6 max-w-md">
            No species match your current filters. Try adjusting your search criteria.
          </p>
          {hasActiveFilters && (
            <Button onClick={handleClearFilters} variant="outline">
              Clear All Filters
            </Button>
          )}
        </div>
      ) : (
        <>
          <div className="mb-4 text-sm text-muted-foreground">
            Showing {filteredSpecies.length} of {speciesData.length} species
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredSpecies.map((species) => (
              <SpeciesCard key={species.id} species={species} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
