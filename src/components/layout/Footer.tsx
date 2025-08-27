import Link from 'next/link';
import { Store } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/95">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link href="/" className="flex items-center space-x-2">
            <Store className="h-6 w-6 text-primary" />
            <p className="text-lg font-bold font-headline sm:inline-block">ChromaCart</p>
          </Link>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by an AI engineer. The source code is available.
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} ChromaCart. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
