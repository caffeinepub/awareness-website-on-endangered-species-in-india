export interface Species {
  id: string;
  name: string;
  scientificName: string;
  status: 'Critically Endangered' | 'Endangered' | 'Vulnerable';
  region: string;
  habitat: string;
  threats: string[];
  conservationNotes: string;
  image: string;
  summary: string;
}

export const speciesData: Species[] = [
  {
    id: 'bengal-tiger',
    name: 'Bengal Tiger',
    scientificName: 'Panthera tigris tigris',
    status: 'Endangered',
    region: 'Central and Northern India',
    habitat: 'Tropical forests, grasslands, and mangroves',
    threats: [
      'Habitat loss and fragmentation',
      'Poaching for skin and body parts',
      'Human-wildlife conflict',
      'Prey depletion'
    ],
    conservationNotes: 'Project Tiger has helped increase tiger populations in protected reserves. Continued efforts focus on corridor connectivity and anti-poaching measures.',
    image: '/assets/generated/species-bengal-tiger.dim_1024x1024.png',
    summary: 'The majestic Bengal Tiger is India\'s national animal and a symbol of wildlife conservation efforts across the country.'
  },
  {
    id: 'asiatic-lion',
    name: 'Asiatic Lion',
    scientificName: 'Panthera leo persica',
    status: 'Endangered',
    region: 'Gir Forest, Gujarat',
    habitat: 'Dry deciduous forests and grasslands',
    threats: [
      'Limited geographic range',
      'Disease vulnerability',
      'Genetic bottleneck',
      'Human encroachment'
    ],
    conservationNotes: 'The entire wild population exists in Gir Forest National Park. Conservation efforts include habitat management and plans for establishing a second population.',
    image: '/assets/generated/species-asiatic-lion.dim_1024x1024.png',
    summary: 'Once widespread across Asia, the Asiatic Lion now survives only in Gujarat\'s Gir Forest, making it one of the rarest big cats.'
  },
  {
    id: 'indian-elephant',
    name: 'Indian Elephant',
    scientificName: 'Elephas maximus indicus',
    status: 'Endangered',
    region: 'Southern, Central, and Northeastern India',
    habitat: 'Tropical forests, grasslands, and scrublands',
    threats: [
      'Habitat fragmentation',
      'Human-elephant conflict',
      'Poaching for ivory',
      'Railway and road accidents'
    ],
    conservationNotes: 'Project Elephant works to protect elephant corridors and mitigate human-elephant conflict through early warning systems and habitat restoration.',
    image: '/assets/generated/species-indian-elephant.dim_1024x1024.png',
    summary: 'Indian Elephants are keystone species that play a crucial role in maintaining forest ecosystems across the subcontinent.'
  },
  {
    id: 'red-panda',
    name: 'Red Panda',
    scientificName: 'Ailurus fulgens',
    status: 'Endangered',
    region: 'Eastern Himalayas (Sikkim, Arunachal Pradesh)',
    habitat: 'Temperate forests with bamboo understory',
    threats: [
      'Habitat loss and degradation',
      'Climate change affecting bamboo',
      'Poaching and illegal pet trade',
      'Livestock grazing'
    ],
    conservationNotes: 'Conservation programs focus on protecting high-altitude forests and creating awareness among local communities about this unique species.',
    image: '/assets/generated/species-red-panda.dim_1024x1024.png',
    summary: 'The adorable Red Panda inhabits the cool forests of the Eastern Himalayas and depends heavily on bamboo for survival.'
  },
  {
    id: 'ganges-dolphin',
    name: 'Ganges River Dolphin',
    scientificName: 'Platanista gangetica',
    status: 'Endangered',
    region: 'Ganges, Brahmaputra, and Meghna river systems',
    habitat: 'Freshwater rivers with deep pools',
    threats: [
      'River pollution',
      'Dam construction',
      'Fishing net entanglement',
      'Reduced river flow'
    ],
    conservationNotes: 'Declared India\'s National Aquatic Animal, conservation efforts include river cleaning initiatives and protected river stretches.',
    image: '/assets/generated/species-ganges-dolphin.dim_1024x1024.png',
    summary: 'This blind freshwater dolphin is an indicator species for the health of India\'s major river systems.'
  },
  {
    id: 'great-indian-bustard',
    name: 'Great Indian Bustard',
    scientificName: 'Ardeotis nigriceps',
    status: 'Critically Endangered',
    region: 'Rajasthan, Gujarat, Maharashtra',
    habitat: 'Grasslands and semi-arid regions',
    threats: [
      'Habitat conversion to agriculture',
      'Power line collisions',
      'Hunting and egg collection',
      'Disturbance from human activities'
    ],
    conservationNotes: 'With fewer than 150 individuals remaining, intensive conservation breeding programs and power line mitigation are underway.',
    image: '/assets/generated/species-great-indian-bustard.dim_1024x1024.png',
    summary: 'One of the world\'s heaviest flying birds, the Great Indian Bustard is on the brink of extinction with urgent conservation needs.'
  },
  {
    id: 'snow-leopard',
    name: 'Snow Leopard',
    scientificName: 'Panthera uncia',
    status: 'Vulnerable',
    region: 'Himalayas and Trans-Himalayas',
    habitat: 'High-altitude mountains and alpine meadows',
    threats: [
      'Retaliatory killing by herders',
      'Poaching for fur and bones',
      'Prey depletion',
      'Climate change'
    ],
    conservationNotes: 'Project Snow Leopard focuses on community-based conservation, livestock insurance schemes, and trans-boundary cooperation.',
    image: '/assets/generated/species-snow-leopard.dim_1024x1024.png',
    summary: 'The elusive Snow Leopard roams the high mountains of the Himalayas, perfectly adapted to one of Earth\'s harshest environments.'
  },
  {
    id: 'indian-pangolin',
    name: 'Indian Pangolin',
    scientificName: 'Manis crassicaudata',
    status: 'Endangered',
    region: 'Throughout India except northeastern states',
    habitat: 'Forests, grasslands, and agricultural areas',
    threats: [
      'Illegal wildlife trade',
      'Poaching for scales and meat',
      'Habitat loss',
      'Road mortality'
    ],
    conservationNotes: 'Despite legal protection, pangolins remain the most trafficked mammals globally. Conservation efforts focus on anti-poaching and awareness.',
    image: '/assets/generated/species-indian-pangolin.dim_1024x1024.png',
    summary: 'The scaly Indian Pangolin is a unique insectivore facing severe threats from illegal wildlife trade.'
  }
];

export const getSpeciesById = (id: string): Species | undefined => {
  return speciesData.find(species => species.id === id);
};

export const getUniqueRegions = (): string[] => {
  const regions = speciesData.map(s => s.region);
  return Array.from(new Set(regions)).sort();
};

export const getUniqueStatuses = (): string[] => {
  const statuses = speciesData.map(s => s.status);
  return Array.from(new Set(statuses)).sort();
};
