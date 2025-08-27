'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Store, User, Settings } from 'lucide-react';
import { useCart } from '@/contexts/CartProvider';
import { CartSheet } from '../cart/CartSheet';

export function Header() {
  const { cartItems } = useCart();
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Store className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline sm:inline-block">
            ChromaCart
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link
            href="/"
            className="transition-colors hover:text-foreground/80 text-foreground/60 font-medium"
          >
            Home
          </Link>
          <Link
            href="/#products"
            className="transition-colors hover:text-foreground/80 text-foreground/60 font-medium"
          >
            Products
          </Link>
          <Link
            href="/ux-laws-explained"
            className="transition-colors hover:text-foreground/80 text-foreground/60 font-medium"
          >
            UX Laws
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
           <Button variant="ghost" size="icon" asChild>
            <Link href="/user" aria-label="User Profile">
              <User className="h-5 w-5" />
            </Link>
          </Button>
           <Button variant="ghost" size="icon" asChild>
            <Link href="/settings" aria-label="Settings">
              <Settings className="h-5 w-5" />
            </Link>
          </Button>
          <CartSheet>
            <Button variant="ghost" size="icon" aria-label="Open cart">
              <div className="relative">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs text-accent-foreground">
                    {itemCount}
                  </span>
                )}
              </div>
            </Button>
          </CartSheet>
        </div>
      </div>
    </header>
  );
}
