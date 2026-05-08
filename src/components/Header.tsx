
'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { Logo } from './Logo';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { LogOut, Menu as MenuIcon, ShoppingCart } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useToast } from '@/hooks/use-toast';

const navLinks = [
  { href: '/menu', label: 'Menu' },
  { href: '/recommendations', label: 'AI Helper' },
  { href: '/orders', label: 'My Orders' },
  { href: '/cart', label: 'My Cart', icon: <ShoppingCart className="h-4 w-4" /> },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const { user, logout, loading } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/login');
      toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
      });
    } catch (error) {
      console.error('Logout failed:', error);
      toast({
        title: 'Logout Failed',
        description: 'There was an error logging you out. Please try again.',
        variant: 'destructive',
      });
    }
  };


  const NavLinksComponent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <nav className={cn('flex items-center space-x-4 lg:space-x-6', { 'flex-col items-start space-x-0 space-y-4 mt-8': isMobile })}>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary flex items-center gap-2',
            pathname.startsWith(link.href) ? 'text-primary' : 'text-muted-foreground'
          )}
        >
          {link.icon}
          {link.label}
        </Link>
      ))}
      {user && !loading && (
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary flex items-center gap-2 p-0 h-auto"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      )}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>
        
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <MenuIcon className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px]">
              <div className="p-4">
                <Logo />
                <NavLinksComponent isMobile={true} />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="hidden md:flex flex-1 items-center justify-start space-x-6 ml-6">
          <NavLinksComponent />
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
            {loading ? (
              <div className="hidden md:flex items-center space-x-2">
                {/* You can add a skeleton loader here if you want */}
              </div>
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                       <AvatarImage src={`https://placehold.co/40x40.png`} alt={user.email?.charAt(0).toUpperCase()} />
                       <AvatarFallback>{user.email?.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">My Account</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Button variant="ghost" asChild>
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/register">Sign Up</Link>
                </Button>
              </div>
            )}
        </div>
      </div>
    </header>
  );
}
