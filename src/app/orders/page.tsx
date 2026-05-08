
'use client';

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { userOrders } from "@/lib/data";
import { cn } from "@/lib/utils";


export default function OrdersPage() {

  return (
    <div 
      className="w-full min-h-[calc(100vh-4rem)] py-12 bg-cover bg-center"
      style={{ backgroundImage: "url('https://i.postimg.cc/fWxxDnSQ/a1-1715746248791.jpg')" }}
    >
      <div className="bg-black/60 min-h-[calc(100vh-4rem)] py-12">
        <div className="container">
          <Card 
            className="bg-transparent border-none shadow-none"
          >
            <CardHeader>
              <CardTitle className="font-headline text-2xl md:text-3xl text-white">My Orders</CardTitle>
              <CardDescription className="text-gray-300">A list of your recent orders.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-primary rounded-lg overflow-hidden bg-card/80 backdrop-blur-sm">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent border-b-primary/50">
                      <TableHead className="text-card-foreground">Order ID</TableHead>
                      <TableHead className="text-card-foreground">Customer</TableHead>
                      <TableHead className="text-card-foreground">Date</TableHead>
                      <TableHead className="text-card-foreground">Status</TableHead>
                      <TableHead className="text-right text-card-foreground">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userOrders.map((order) => (
                      <TableRow key={order.id} className="transition-colors hover:bg-primary/40 data-[state=selected]:bg-primary/30 border-b-primary/20">
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.customerName}</TableCell>
                        <TableCell>{order.date}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              order.status === 'Delivered' ? 'default' :
                              order.status === 'In Progress' ? 'secondary' :
                              'destructive'
                            }
                            className={cn(
                              order.status === 'Delivered' && 'bg-accent text-accent-foreground',
                              order.status === 'In Progress' && 'bg-blue-200 text-blue-800',
                              order.status === 'Cancelled' && 'bg-red-200 text-red-800',
                            )}
                          >
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell className={cn("text-right", "font-price")}>₹{order.total.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
