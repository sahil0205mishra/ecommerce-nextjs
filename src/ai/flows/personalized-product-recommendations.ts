// This is a server-side file.
'use server';

/**
 * @fileOverview Personalized product recommendations flow.
 *
 * This file defines a Genkit flow that provides personalized product recommendations
 * based on a user's browsing history and past purchases, leveraging Weber's Law
 * for subtle, incremental changes in recommendations.
 *
 * @exports personalizedProductRecommendations - The function to trigger the flow.
 * @exports PersonalizedProductRecommendationsInput - The input type for the function.
 * @exports PersonalizedProductRecommendationsOutput - The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the personalized product recommendations flow.
 */
const PersonalizedProductRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  browsingHistory: z.array(z.string()).describe('The user browsing history, as a list of product IDs.'),
  pastPurchases: z.array(z.string()).describe('The user past purchases, as a list of product IDs.'),
  currentCart: z.array(z.string()).optional().describe('The user current cart, as a list of product IDs.'),
});

export type PersonalizedProductRecommendationsInput = z.infer<typeof PersonalizedProductRecommendationsInputSchema>;

/**
 * Output schema for the personalized product recommendations flow.
 */
const PersonalizedProductRecommendationsOutputSchema = z.object({
  recommendedProducts: z.array(z.string()).describe('A list of recommended product IDs.'),
});

export type PersonalizedProductRecommendationsOutput = z.infer<typeof PersonalizedProductRecommendationsOutputSchema>;

/**
 * Wrapper function to trigger the personalized product recommendations flow.
 * @param input - The input for the flow.
 * @returns The output of the flow.
 */
export async function personalizedProductRecommendations(input: PersonalizedProductRecommendationsInput): Promise<PersonalizedProductRecommendationsOutput> {
  return personalizedProductRecommendationsFlow(input);
}

const productRecommendationPrompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: {
    schema: PersonalizedProductRecommendationsInputSchema,
  },
  output: {
    schema: PersonalizedProductRecommendationsOutputSchema,
  },
  prompt: `You are an e-commerce recommendation system.

  Based on the user's browsing history, past purchases, and current cart,
  recommend products that the user is likely to be interested in.

  Apply Weber's Law by making small, subtle changes to the recommendations
  based on the user's history.

  User ID: {{{userId}}}
  Browsing History: {{#each browsingHistory}}{{{this}}}, {{/each}}
  Past Purchases: {{#each pastPurchases}}{{{this}}}, {{/each}}
  Current Cart: {{#if currentCart}}{{#each currentCart}}{{{this}}}, {{/each}}{{else}}none{{/if}}

  Recommended Products:`, // Ensure the output matches the schema.
});

/**
 * Genkit flow for personalized product recommendations.
 */
const personalizedProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedProductRecommendationsFlow',
    inputSchema: PersonalizedProductRecommendationsInputSchema,
    outputSchema: PersonalizedProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await productRecommendationPrompt(input);
    return output!;
  }
);
