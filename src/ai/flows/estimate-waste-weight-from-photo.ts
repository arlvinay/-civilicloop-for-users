'use server';
/**
 * @fileOverview Estimates the weight of waste from a photo using Genkit.
 *
 * - estimateWasteWeightFromPhoto - A function that handles the waste weight estimation process.
 * - EstimateWasteWeightFromPhotoInput - The input type for the estimateWasteWeightFromPhoto function.
 * - EstimateWasteWeightFromPhotoOutput - The return type for the estimateWasteWeightFromPhoto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EstimateWasteWeightFromPhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the waste, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  wasteType: z.string().describe('The type of waste in the photo (e.g., plastic, paper, glass).'),
});
export type EstimateWasteWeightFromPhotoInput = z.infer<
  typeof EstimateWasteWeightFromPhotoInputSchema
>;

const EstimateWasteWeightFromPhotoOutputSchema = z.object({
  estimatedWeightKg: z
    .number()
    .describe('The estimated weight of the waste in kilograms.'),
  confidence: z
    .number()
    .describe('The confidence level of the weight estimation (0-1).'),
});
export type EstimateWasteWeightFromPhotoOutput = z.infer<
  typeof EstimateWasteWeightFromPhotoOutputSchema
>;

export async function estimateWasteWeightFromPhoto(
  input: EstimateWasteWeightFromPhotoInput
): Promise<EstimateWasteWeightFromPhotoOutput> {
  return estimateWasteWeightFromPhotoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'estimateWasteWeightFromPhotoPrompt',
  input: {schema: EstimateWasteWeightFromPhotoInputSchema},
  output: {schema: EstimateWasteWeightFromPhotoOutputSchema},
  prompt: `You are an expert in waste management and recycling. You are able to estimate the weight of waste in a photo based on the waste type and the visual information in the photo.

  Analyze the following photo of waste and estimate its weight in kilograms. Provide a confidence level for your estimation between 0 and 1.

  Waste Type: {{{wasteType}}}
  Photo: {{media url=photoDataUri}}

  Ensure that your response is ONLY a JSON object that conforms to the EstimateWasteWeightFromPhotoOutputSchema schema.
  `,
});

const estimateWasteWeightFromPhotoFlow = ai.defineFlow(
  {
    name: 'estimateWasteWeightFromPhotoFlow',
    inputSchema: EstimateWasteWeightFromPhotoInputSchema,
    outputSchema: EstimateWasteWeightFromPhotoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
