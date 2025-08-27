'use client';

import * as React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/products/ProductCard';
import { products, type Product } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PersonalizedRecommendations } from '@/components/products/PersonalizedRecommendations';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const [activeCategory, setActiveCategory] = React.useState('All');

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const handleTabChange = (category: string) => {
    setActiveCategory(category);
  };

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col gap-8 md:gap-16">
      <section className="relative h-[60vh] max-h-[600px] w-full overflow-hidden rounded-b-3xl bg-primary/10">
        <Image
          src="/images/main.jpg"
          alt="E-commerce hero image"
          fill
          className="object-cover opacity-20"
          data-ai-hint="abstract geometric pattern"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-primary">
              Shopping, Perfected by Science.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-foreground/80">
              Discover ChromaCart, where every click is guided by proven UX laws
              for a seamless, intuitive, and delightful journey.
            </p>
            <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground" onClick={scrollToProducts}>
              Explore Products <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
      
      <div className="container mx-auto px-4">
        <PersonalizedRecommendations />

        <section id="products" className="py-12 md:py-16 animate-in fade-in duration-500 delay-300">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Products</h2>
            <p className="mt-2 max-w-xl text-foreground/70">
              Hand-picked selection of high-quality items. Filter by category to find exactly what you need.
            </p>
          </div>

          <Tabs defaultValue="All" className="w-full" onValueChange={handleTabChange}>
            <div className="flex justify-center mb-8">
              <TabsList className="grid w-full max-w-md grid-cols-4">
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category}>
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {categories.map(category => (
              <TabsContent key={category} value={category}>
                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                    />
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>
      </div>
    </div>
  );
}
