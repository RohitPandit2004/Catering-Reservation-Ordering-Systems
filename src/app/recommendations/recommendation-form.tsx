
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { getMenuRecommendations } from './actions';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  orderHistory: z.string().optional(),
  cateringDescription: z.string().min(20, {
    message: 'Please describe your event in at least 20 characters.',
  }),
});

type FormData = z.infer<typeof formSchema>;

export function RecommendationForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendation, setRecommendation] = useState('');
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      orderHistory: '',
      cateringDescription: '',
    },
  });

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setRecommendation('');
    try {
      const result = await getMenuRecommendations(data);
      setRecommendation(result);
    } catch (error) {
      console.error('Failed to get recommendations:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate recommendations. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <Card 
        className="max-w-2xl mx-auto text-white" 
        style={{ background: 'linear-gradient(90deg, rgba(155, 42, 53, 1) 17%, rgba(199, 100, 87, 1) 49%, rgba(189, 95, 55, 1) 100%)' }}
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Sparkles /> AI Menu Assistant
              </CardTitle>
              <CardDescription className="text-gray-200">
                Describe your event, and our AI will suggest a personalized menu for you.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="cateringDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Event Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., A traditional wedding reception for 100 guests, with a preference for vegetarian North Indian cuisine."
                        {...field}
                        className="bg-black/30 text-white placeholder:text-gray-400"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="orderHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Past Orders (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Last time I ordered the Festival Platter and Punjabi Dhaba Special."
                        {...field}
                        className="bg-black/30 text-white placeholder:text-gray-400"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} variant="secondary">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Get Recommendations'
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      {isLoading && (
         <Card className="max-w-2xl mx-auto mt-8" style={{ background: 'linear-gradient(90deg, rgba(155, 42, 53, 1) 17%, rgba(199, 100, 87, 1) 49%, rgba(189, 95, 55, 1) 100%)' }}>
            <CardHeader>
                <CardTitle className="font-headline text-white">Generating your menu...</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="h-4 bg-white/20 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-white/20 rounded w-full animate-pulse"></div>
                <div className="h-4 bg-white/20 rounded w-1/2 animate-pulse"></div>
            </CardContent>
         </Card>
      )}

      {recommendation && !isLoading && (
        <Card 
          className="max-w-2xl mx-auto mt-8 text-white" 
          style={{ background: 'linear-gradient(90deg, rgba(155, 42, 53, 1) 17%, rgba(199, 100, 87, 1) 49%, rgba(189, 95, 55, 1) 100%)' }}
        >
          <CardHeader>
            <CardTitle className="font-headline">Your AI-Powered Menu Recommendation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-white font-body">
              {recommendation.split('\n').map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
