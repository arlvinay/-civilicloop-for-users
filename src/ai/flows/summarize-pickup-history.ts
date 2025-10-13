'use server';

/**
 * @fileOverview Summarizes a user's pickup history to provide insights into their environmental impact.
 *
 * - summarizePickupHistory - A function that summarizes the pickup history.
 * - SummarizePickupHistoryInput - The input type for the summarizePickupHistory function.
 * - SummarizePickupHistoryOutput - The return type for the summarizePickupHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePickupHistoryInputSchema = z.object({
  pickupHistory: z.string().describe('A detailed history of waste pickups, including types and quantities.'),
});
export type SummarizePickupHistoryInput = z.infer<typeof SummarizePickupHistoryInputSchema>;

const SummarizePickupHistoryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the user\u2019s environmental impact based on their pickup history.'),
});
export type SummarizePickupHistoryOutput = z.infer<typeof SummarizePickupHistoryOutputSchema>;

export async function summarizePickupHistory(input: SummarizePickupHistoryInput): Promise<SummarizePickupHistoryOutput> {
  return summarizePickupHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePickupHistoryPrompt',
  input: {schema: SummarizePickupHistoryInputSchema},
  output: {schema: SummarizePickupHistoryOutputSchema},
  prompt: `You are an AI assistant that analyzes waste pickup history and provides a summary of the user's environmental impact.

  Summarize the following pickup history in a way that highlights the user's positive contributions to recycling and waste reduction. Be encouraging and positive.  Be relatively brief.

  Pickup History: {{{pickupHistory}}}`,
});

const summarizePickupHistoryFlow = ai.defineFlow(
  {
    name: 'summarizePickupHistoryFlow',
    inputSchema: SummarizePickupHistoryInputSchema,
    outputSchema: SummarizePickupHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
