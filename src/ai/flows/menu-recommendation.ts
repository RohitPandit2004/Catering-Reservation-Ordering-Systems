'use server';

/**
 * @fileOverview An AI agent that recommends menu options based on user input.
 *
 * - menuRecommendation - A function that generates menu recommendations.
 * - MenuRecommendationInput - The input type for the menuRecommendation function.
 * - MenuRecommendationOutput - The return type for the menuRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MenuRecommendationInputSchema = z.object({
  orderHistory: z.string().optional().describe('Past order history of the user.'),
  cateringDescription: z
    .string()
    .describe('A description of the catering needs for the event.'),
});
export type MenuRecommendationInput = z.infer<typeof MenuRecommendationInputSchema>;

const MenuRecommendationOutputSchema = z.object({
  menuRecommendations: z
    .string()
    .describe('AI-powered menu recommendations based on the provided information.'),
});
export type MenuRecommendationOutput = z.infer<typeof MenuRecommendationOutputSchema>;

export async function menuRecommendation(input: MenuRecommendationInput): Promise<MenuRecommendationOutput> {
  return menuRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'menuRecommendationPrompt',
  input: {schema: MenuRecommendationInputSchema},
  output: {schema: MenuRecommendationOutputSchema},
  prompt: `You are an AI catering assistant for "Tradition Table", a service specializing in authentic Indian cuisine. Your goal is to provide helpful, friendly, and well-structured menu recommendations.

Based on the provided information, suggest a menu. The output should be a single block of text.

Start with a friendly greeting.
Then, present the menu recommendations in a clear, easy-to-read format. You can use markdown for lists if you want.
Conclude with a warm closing statement.

Here is the information provided by the user:
Past Order History: {{{orderHistory}}}
Catering Description: {{{cateringDescription}}}
`,
});

const menuRecommendationFlow = ai.defineFlow(
  {
    name: 'menuRecommendationFlow',
    inputSchema: MenuRecommendationInputSchema,
    outputSchema: MenuRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
