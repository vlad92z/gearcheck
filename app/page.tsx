import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center py-12">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          Welcome to GearCheck
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Your comprehensive source for guitar reviews, comparisons, and insights.
          Powered by Cloudflare D1 and Next.js.
        </p>
        <Link href="/guitars">
          <Button size="lg">Browse Guitars</Button>
        </Link>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>🎸 Guitar Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Detailed reviews of guitars from top brands. Compare specs, prices, and ratings.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>⚡ Cloudflare D1</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Lightning-fast data access with Cloudflare&apos;s D1 SQLite database at the edge.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>🚀 Modern Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Built with Next.js App Router, TypeScript, Tailwind CSS, and Drizzle ORM.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="bg-blue-50 rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-4">Tech Stack</h2>
        <ul className="space-y-2 text-gray-700">
          <li>✓ <strong>Next.js 16</strong> - App Router with React Server Components</li>
          <li>✓ <strong>TypeScript</strong> - Full type safety throughout</li>
          <li>✓ <strong>Tailwind CSS 4</strong> - Modern utility-first styling</li>
          <li>✓ <strong>Drizzle ORM</strong> - Type-safe database queries</li>
          <li>✓ <strong>Cloudflare D1</strong> - SQLite database at the edge</li>
          <li>✓ <strong>Cloudflare Pages</strong> - Fast, global deployment</li>
        </ul>
      </section>
    </div>
  );
}
