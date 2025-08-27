'use client';

import * as React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Product } from '@/lib/data';
import { useCart } from '@/contexts/CartProvider';
import { Plus } from 'lucide-react';

export function ProductCard({ 
  product
}: { 
  product: Product,
}) {
  const { addToCart } = useCart();

  return (
    <Card className="flex flex-col overflow-hidden rounded-lg shadow-lg transition-all hover:shadow-xl duration-300 group">
      <CardHeader className="p-0 relative">
        <div className="relative h-56 w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={product.aiHint}
            />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="text-lg font-semibold tracking-tight">{product.name}</CardTitle>
        <p className="mt-2 text-sm text-muted-foreground">{product.description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
        <Button onClick={() => addToCart(product)} size="lg" className="bg-primary hover:bg-primary/90">
          <Plus className="mr-2 h-5 w-5" /> Add
        </Button>
      </CardFooter>
    </Card>
  );
}
