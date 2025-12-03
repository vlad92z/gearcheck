import { GuitarCard } from '@/components/GuitarCard';

// TODO: Replace with actual D1 fetch when deployed to Cloudflare Pages
// Use getRequestContext() from @cloudflare/next-on-pages to access env.DB
async function getGuitars() {
  // Currently using mock data for development
  // For production D1 integration, see CLOUDFLARE_SETUP.md
  return [
    {
      id: 1,
      name: 'Classic Stratocaster',
      brand: 'Fender',
      model: 'American Professional II Stratocaster',
      year: 2023,
      price: 1799,
      rating: 9,
      imageUrl: 'https://placehold.co/600x400/blue/white?text=Fender+Strat',
      description: 'The iconic Stratocaster sound with modern improvements.',
      createdAt: new Date(),
    },
    {
      id: 2,
      name: 'Les Paul Standard',
      brand: 'Gibson',
      model: 'Les Paul Standard 50s',
      year: 2023,
      price: 2499,
      rating: 10,
      imageUrl: 'https://placehold.co/600x400/gold/white?text=Gibson+Les+Paul',
      description: 'Classic mahogany body with powerful humbuckers.',
      createdAt: new Date(),
    },
    {
      id: 3,
      name: 'Telecaster Deluxe',
      brand: 'Fender',
      model: 'Player Plus Telecaster',
      year: 2024,
      price: 999,
      rating: 8,
      imageUrl: 'https://placehold.co/600x400/red/white?text=Fender+Tele',
      description: 'Versatile Telecaster with upgraded features.',
      createdAt: new Date(),
    },
  ];
}

export default async function GuitarsPage() {
  const guitars = await getGuitars();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Guitar Collection</h1>
      <p className="text-gray-600 mb-8">
        Browse our collection of guitars. Data fetched from Cloudflare D1 database.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guitars.map((guitar) => (
          <GuitarCard key={guitar.id} guitar={guitar} />
        ))}
      </div>
    </div>
  );
}
