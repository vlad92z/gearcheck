import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';

// This will be replaced with actual D1 fetch in Cloudflare Pages
async function getGuitar(id: string) {
  // Mock data for development
  const guitars = [
    {
      id: 1,
      name: 'Classic Stratocaster',
      brand: 'Fender',
      model: 'American Professional II Stratocaster',
      year: 2023,
      price: 1799,
      rating: 9,
      imageUrl: 'https://placehold.co/600x400/blue/white?text=Fender+Strat',
      description: 'The iconic Stratocaster sound with modern improvements. Features V-Mod II pickups, upgraded bridge, and a comfortable Deep C neck profile.',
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
      description: 'Classic mahogany body with powerful humbuckers. The quintessential rock guitar with thick, sustained tones.',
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
      description: 'Versatile Telecaster with upgraded features. Noiseless pickups and a modern 12" radius fingerboard.',
      createdAt: new Date(),
    },
  ];
  
  return guitars.find(g => g.id === parseInt(id));
}

export default async function GuitarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const guitar = await getGuitar(id);

  if (!guitar) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold mb-4">Guitar Not Found</h1>
        <p className="text-gray-600 mb-6">The guitar you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/guitars">
          <Button>Back to Guitars</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/guitars" className="inline-block mb-6">
        <Button variant="outline">← Back to Guitars</Button>
      </Link>
      
      <Card>
        <div className="grid md:grid-cols-2 gap-6">
          {guitar.imageUrl && (
            <div className="aspect-square w-full overflow-hidden bg-gray-200 relative">
              <Image
                src={guitar.imageUrl}
                alt={`${guitar.brand} ${guitar.model}`}
                fill
                className="object-cover"
              />
            </div>
          )}
          
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-2">
              {guitar.brand} {guitar.model}
            </h1>
            <p className="text-xl text-gray-600 mb-4">{guitar.name}</p>
            
            <div className="space-y-4 mb-6">
              {guitar.year && (
                <div>
                  <span className="font-semibold">Year:</span> {guitar.year}
                </div>
              )}
              {guitar.price && (
                <div className="text-2xl font-bold text-blue-600">
                  ${guitar.price.toLocaleString()}
                </div>
              )}
              {guitar.rating && (
                <div className="flex items-center">
                  <span className="font-semibold mr-2">Rating:</span>
                  <span className="text-yellow-500 text-xl">★</span>
                  <span className="ml-1 text-lg">{guitar.rating}/10</span>
                </div>
              )}
            </div>
            
            <div>
              <h2 className="text-xl font-semibold mb-2">Description</h2>
              <p className="text-gray-700 leading-relaxed">{guitar.description}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
