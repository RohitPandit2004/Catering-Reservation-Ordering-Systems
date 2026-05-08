import Link from 'next/link';
import { UtensilsCrossed } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Tradition Table Home">
      <UtensilsCrossed className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline text-foreground tracking-wider">
        Tradition Table
      </span>
    </Link>
  );
}
