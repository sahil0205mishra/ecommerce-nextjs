'use client';

import { useCart } from '@/contexts/CartProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import Image from 'next/image';
import { Minus, Plus, Trash2 } from 'lucide-react';

export default function CartPage() {
  const { cartItems, decreaseQuantity, addToCart, removeFromCart, clearCart } = useCart();
  const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="container mx-auto max-w-4xl py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight">Your Shopping Cart</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Review your items and proceed to checkout.
        </p>
      </div>
      {cartItems.length > 0 ? (
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col divide-y">
              {cartItems.map(item => (
                <div key={item.product.id} className="flex items-center gap-4 py-4">
                  <div className="relative h-24 w-24 overflow-hidden rounded-md">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      data-ai-hint={item.product.aiHint}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{item.product.name}</h3>
                    <p className="text-md text-muted-foreground">${item.product.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => decreaseQuantity(item.product.id)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => addToCart(item.product)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => removeFromCart(item.product.id)}
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="bg-primary/5 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-2xl font-bold">
              Total: <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={clearCart}>Clear Cart</Button>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">Proceed to Checkout</Button>
            </div>
          </CardFooter>
        </Card>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold">Your cart is empty</h2>
          <p className="mt-2 text-muted-foreground">Looks like you haven't added anything yet.</p>
        </div>
      )}
    </div>
  );
}
