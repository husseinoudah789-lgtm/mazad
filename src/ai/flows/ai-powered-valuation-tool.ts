'use server';

/**
 * @fileOverview An AI-powered valuation tool for suggesting starting bids for auction items.
 *
 * - generateStartingBid - A function that generates a suggested starting bid for an item.
 * - GenerateStartingBidInput - The input type for the generateStartingBid function.
 * - GenerateStartingBidOutput - The return type for the generateStartingBid function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStartingBidInputSchema = z.object({
  itemDetails: z.string().describe('Detailed description of the item being auctioned.'),
  comparableAuctionData: z
    .string()
    .describe(
      'Data from comparable auctions, including item descriptions, final prices, and number of bids.'
    ),
});
export type GenerateStartingBidInput = z.infer<typeof GenerateStartingBidInputSchema>;

const GenerateStartingBidOutputSchema = z.object({
  suggestedStartingBid: z
    .number()
    .describe('The AI-suggested starting bid for the item, based on the input data.'),
  reasoning: z
    .string()
    .describe(
      'Explanation of why the AI suggested this starting bid, referencing specific details from the input data.'
    ),
});
export type GenerateStartingBidOutput = z.infer<typeof GenerateStartingBidOutputSchema>;

export async function generateStartingBid(
  input: GenerateStartingBidInput
): Promise<GenerateStartingBidOutput> {
  return generateStartingBidFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStartingBidPrompt',
  input: {schema: GenerateStartingBidInputSchema},
  output: {schema: GenerateStartingBidOutputSchema},
  prompt: `You are an AI-powered auction valuation expert. Analyze the item details and comparable auction data to suggest a starting bid.

Item Details: {{{itemDetails}}}

Comparable Auction Data: {{{comparableAuctionData}}}

Consider these factors when determining the starting bid:
- Condition of the item
- Rarity of the item
- Demand for the item
- Final prices of comparable items in past auctions

Provide a suggestedStartingBid as a number and a reasoning explaining your suggestion, referencing the item details and comparable auction data. Focus on pricing the item to encourage bidding activity. Round to the nearest whole number.
`,
});

const generateStartingBidFlow = ai.defineFlow(
  {
    name: 'generateStartingBidFlow',
    inputSchema: GenerateStartingBidInputSchema,
    outputSchema: GenerateStartingBidOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
