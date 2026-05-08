
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { menuItems } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Star, Utensils } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export default function Home() {
  const featuredItems = menuItems.slice(0, 3);

  const testimonials = [
    {
      name: 'Ananya Sharma',
      event: 'Wedding Reception',
      quote: "Tradition Table made our wedding a culinary masterpiece. The Royal Wedding Feast was beyond our expectations. Every guest was raving about the food!",
      rating: 5,
      avatar: 'AS',
    },
    {
      name: 'Rohan Mehta',
      event: 'Corporate Event',
      quote: "The Corporate Lunch Box was a huge hit at our annual meeting. Professional, punctual, and absolutely delicious. Highly recommended for any corporate gathering.",
      rating: 5,
      avatar: 'RM',
    },
    {
      name: 'Priya Desai',
      event: 'Diwali Party',
      quote: "The Festival Platter was the star of our Diwali party. The variety and authenticity of the sweets and savories were just perfect. It felt like home.",
      rating: 4,
      avatar: 'PD',
    },
  ];

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48" style={{ backgroundColor: '#621708' }}>
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter font-headline sm:text-5xl xl:text-6xl/none text-primary">
                    Tradition Table
                  </h1>
                  <p className="max-w-[600px] text-gray-200 md:text-xl font-body">
                    Experience the rich flavors of authentic Indian cuisine. We bring traditional recipes to your events, making every occasion a memorable one.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/menu">
                      Explore Our Menu
                      <Utensils className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" size="lg">
                    <Link href="/recommendations">
                      Get AI Recommendations
                      <Sparkles className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://i.postimg.cc/brHYMRv4/l-intro-1733153567.jpg"
                width="600"
                height="400"
                alt="Hero"
                data-ai-hint="indian food feast"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last border-4 border-primary-foreground"
              />
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32" style={{ background: 'linear-gradient(90deg, rgba(155, 42, 53, 1) 17%, rgba(199, 100, 87, 1) 49%, rgba(189, 95, 55, 1) 100%)' }}>
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-body">
                  Our Services
                </div>
                <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl text-white">
                  Catering for Every Occasion
                </h2>
                <p className="max-w-[900px] text-gray-200 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                  From weddings to corporate events, we provide exceptional catering services that honor Indian traditions. We partner with local caterers to bring you the best of regional cuisines.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-4 lg:max-w-none mt-12">
              <Card style={{ backgroundColor: '#4a2c2a' }} className="text-white">
                <CardContent className="p-6 grid gap-4">
                  <Image src="https://i.postimg.cc/zGr0B2t4/wedding-photography-spp-gardens-swetha-priyanathan-scaled.webp" data-ai-hint="wedding celebration" alt="Wedding Catering" width={600} height={400} className="rounded-lg object-cover aspect-video" />
                  <div className="grid gap-1">
                    <h3 className="text-lg font-bold font-headline">Weddings</h3>
                    <p className="text-sm text-gray-300 font-body">
                      Grand feasts for your grand day. Let us make your wedding unforgettable.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card style={{ backgroundColor: '#4a2c2a' }} className="text-white">
                <CardContent className="p-6 grid gap-4">
                  <Image src="https://i.postimg.cc/RZ4L96qB/corporate-events.jpg" data-ai-hint="corporate event" alt="Corporate Events" width={600} height={400} className="rounded-lg object-cover aspect-video" />
                  <div className="grid gap-1">
                    <h3 className="text-lg font-bold font-headline">Corporate Events</h3>
                    <p className="text-sm text-gray-300 font-body">
                      Impress your clients and colleagues with authentic, professional catering.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card style={{ backgroundColor: '#4a2c2a' }} className="text-white">
                <CardContent className="p-6 grid gap-4">
                  <Image src="https://i.postimg.cc/mDCPtj66/depositphotos-184221834-stock-photo-group-people-having-party-roof.webp" data-ai-hint="rooftop party" alt="Private Parties" width={600} height={400} className="rounded-lg object-cover aspect-video" />
                  <div className="grid gap-1">
                    <h3 className="text-lg font-bold font-headline">Private Parties</h3>
                    <p className="text-sm text-gray-300 font-body">
                      Celebrate your special moments with the exquisite taste of tradition.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card style={{ backgroundColor: '#4a2c2a' }} className="text-white">
                <CardContent className="p-6 grid gap-4">
                  <Image src="https://i.postimg.cc/FKXMCCzZ/fundraising-event-ideas-sip-and-swine-min.jpg" data-ai-hint="charity event" alt="Charity Events" width={600} height={400} className="rounded-lg object-cover aspect-video" />
                  <div className="grid gap-1">
                    <h3 className="text-lg font-bold font-headline">Charity Events / Fundraisers</h3>
                    <p className="text-sm text-gray-300 font-body">
                      Support your cause with our heartfelt and delicious catering options.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32" style={{ backgroundColor: '#621708' }}>
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-body">
                  Explore Items
                </div>
                <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl text-white">
                  Our Signature Dishes
                </h2>
                <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                  A glimpse into the authentic and flavorful dishes we offer. Each prepared with the finest ingredients and traditional recipes.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              {featuredItems.map((item) => (
                <Card key={item.id} className="flex flex-col bg-card">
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
                  <CardContent className="p-6 flex-grow flex flex-col">
                    <CardTitle className="font-headline text-lg mb-2">{item.name}</CardTitle>
                    <p className="text-sm text-muted-foreground font-body flex-grow">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center mt-12">
                <Button asChild size="lg">
                    <Link href="/menu">
                        View Full Menu
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 lg:py-32" style={{ background: 'linear-gradient(90deg, rgba(155, 42, 53, 1) 17%, rgba(199, 100, 87, 1) 49%, rgba(189, 95, 55, 1) 100%)' }}>
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter font-headline sm:text-5xl text-white">
                  What Our Customers Say
                </h2>
                <p className="max-w-[900px] text-gray-200 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                  Hear from our satisfied clients who have experienced the magic of Tradition Table.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="testimonial-card">
                  <span className="testimonial-card-bg"></span>
                  <div className="content">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={`https://placehold.co/48x48.png`} data-ai-hint="person" />
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold font-headline">{testimonial.name}</p>
                        <p className="text-sm text-gray-300">{testimonial.event}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            'h-5 w-5',
                            i < testimonial.rating ? 'text-primary fill-primary' : 'text-gray-500'
                          )}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-300 font-body">{testimonial.quote}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Tradition Table. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
