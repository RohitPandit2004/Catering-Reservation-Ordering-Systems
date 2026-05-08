
'use client';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div 
      className="w-full min-h-[calc(100vh-4rem)] py-12 bg-cover bg-center"
      style={{ backgroundImage: "url('https://i.postimg.cc/fWxxDnSQ/a1-1715746248791.jpg')" }}
    >
      <div className="bg-black/60 min-h-[calc(100vh-4rem)] py-12">
        <div className="container">
          <Card 
            className="text-white"
            style={{ background: 'linear-gradient(90deg, rgb(109 40 40 / 1) 17%, rgb(82 40 40 / 1) 49%, rgb(59 39 39 / 1) 100%)' }}
          >
            <CardHeader>
              <CardTitle className="font-headline text-2xl md:text-3xl text-white flex items-center gap-2">
                <ShoppingCart className="h-8 w-8" />
                My Cart
              </CardTitle>
            </CardHeader>
            <CardContent>
              {cartItems.length === 0 ? (
                <div className="text-center text-gray-200 py-12">
                  <p className="text-lg mb-4">Your cart is currently empty.</p>
                  <Button asChild variant="secondary" className="transition-transform duration-200 hover:scale-105">
                    <Link href="/menu">Browse Menu</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 rounded-lg bg-black/20 hover:bg-black/40 transition-colors duration-300">
                      <div className="flex items-center gap-4">
                        <Image src={item.image} alt={item.name} width={80} height={80} className="rounded-md object-cover" />
                        <div>
                          <h3 className="font-semibold text-white">{item.name}</h3>
                          <p className={cn("text-sm text-gray-300", "font-price")}>₹{item.price.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="outline" className="bg-transparent text-white hover:bg-white/20 hover:text-white" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center text-white">{item.quantity}</span>
                          <Button size="icon" variant="outline" className="bg-transparent text-white hover:bg-white/20 hover:text-white" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button size="icon" variant="destructive" className="transition-transform duration-200 hover:scale-110" onClick={() => removeFromCart(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            {cartItems.length > 0 && (
              <CardFooter className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className={cn("text-xl font-bold text-white", "font-price")}>
                  Total: ₹{total.toLocaleString()}
                </div>
                <div className="flex gap-4">
                   <Button variant="outline" className="bg-transparent text-white hover:bg-white/20 hover:text-white transition-transform duration-200 hover:scale-105" onClick={clearCart}>Clear Cart</Button>
                   <Button variant="secondary" className="transition-transform duration-200 hover:scale-105">Proceed to Checkout</Button>
                </div>
              </CardFooter>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
