import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Guitar } from '@/drizzle/schema';

interface GuitarCardProps {
  guitar: Guitar;
}

export function GuitarCard({ guitar }: GuitarCardProps) {
  return (
    <Link href={`/guitars/${guitar.id}`}>
      <Card className="hover:shadow-xl transition-shadow cursor-pointer">
        {guitar.imageUrl && (
          <div className="aspect-video w-full overflow-hidden bg-gray-200 relative">
            <Image
              src={guitar.imageUrl}
              alt={`${guitar.brand} ${guitar.model}`}
              fill
              className="object-cover"
            />
          </div>
        )}
        <CardHeader>
          <CardTitle>{guitar.brand} {guitar.model}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-gray-600">{guitar.name}</p>
            {guitar.year && (
              <p className="text-sm text-gray-500">Year: {guitar.year}</p>
            )}
            {guitar.price && (
              <p className="text-lg font-semibold text-blue-600">
                ${guitar.price.toLocaleString()}
              </p>
            )}
            {guitar.rating && (
              <div className="flex items-center">
                <span className="text-yellow-500">★</span>
                <span className="ml-1 text-sm text-gray-600">
                  {guitar.rating}/10
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
