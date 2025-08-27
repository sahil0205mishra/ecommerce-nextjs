'use client';

import * as React from 'react';
import { personalizedProductRecommendations } from '@/ai/flows/personalized-product-recommendations';
import { products, type Product } from '@/lib/data';
import { ProductCard } from './ProductCard';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Sparkles } from 'lucide-react';

const mockUserData = {
  userId: 'user-123',
  browsingHistory: ['prod-001', 'prod-003', 'prod-008'],
  pastPurchases: ['prod-002', 'prod-005'],
};

export function PersonalizedRecommendations() {
  const [recommendedProducts, setRecommendedProducts] = React.useState<
    Product[]
  >([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function getRecommendations() {
      try {
        setLoading(true);
        const result = await personalizedProductRecommendations(mockUserData);
        const recommendedIds = result.recommendedProducts;
        
        // In a real app, you might get more than what you need and slice it.
        // Here we'll just take the first few as the model might return many.
        const filteredProducts = products
          .filter((p) => recommendedIds.includes(p.id))
          .slice(0, 4);

        setRecommendedProducts(filteredProducts);
      } catch (e) {
        console.error(e);
        setError('Could not load personalized recommendations.');
      } finally {
        setLoading(false);
      }
    }
    getRecommendations();
  }, []);

  if (error) {
    return (
       <Alert variant="destructive" className="my-8">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  if (loading) {
    return (
      <section className="py-12 md:py-16">
        <div className="flex items-center gap-2 mb-8">
            <Sparkles className="w-8 h-8 text-accent"/>
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Just For You</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
             <div key={i} className="flex flex-col space-y-3">
             <Skeleton className="h-[225px] w-full rounded-xl" />
             <div className="space-y-2">
               <Skeleton className="h-4 w-3/4" />
               <Skeleton className="h-4 w-1/2" />
             </div>
           </div>
          ))}
        </div>
      </section>
    );
  }

  if (recommendedProducts.length === 0) {
    return null; // Don't show the section if there are no recommendations
  }

  return (
    <section className="py-12 md:py-16 animate-in fade-in duration-500 delay-200">
        <div className="flex items-center gap-4 mb-8">
            <Sparkles className="w-8 h-8 text-accent"/>
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Just For You</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {recommendedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
            ))}
        </div>
    </section>
  );
}
