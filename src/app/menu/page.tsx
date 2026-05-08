'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { menuItems } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/hooks/use-toast';
import type { MenuItem } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function MenuPage() {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item);
    toast({
      title: 'Added to cart',
      description: `${item.name} has been added to your cart.`,
    });
  };

  return (
    <div 
      className="w-full py-12 md:py-16 lg:py-20" 
      style={{ background: 'linear-gradient(90deg, rgba(155, 42, 53, 1) 17%, rgba(199, 100, 87, 1) 49%, rgba(189, 95, 55, 1) 100%)' }}
    >
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline text-white">Our Menu</h1>
          <p className="text-gray-200 mt-2">Discover our range of catering packages for all your events.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <Card key={item.id} className="flex flex-col bg-card hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="p-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={600}
                  height={400}
                  className="object-cover rounded-t-lg aspect-video"
                  data-ai-hint={item.aiHint}
                />
              </CardHeader>
              <CardContent className="pt-6 flex-grow">
                <div className="space-y-2">
                  <CardTitle className="font-headline">{item.name}</CardTitle>
                  <div className="flex gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                  <CardDescription>{item.description}</CardDescription>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <p className={cn("text-xl font-bold text-primary", "font-price")}>₹{item.price.toLocaleString()}</p>
                <Button onClick={() => handleAddToCart(item)}>
                  <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
