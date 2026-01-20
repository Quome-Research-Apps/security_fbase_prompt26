'use server';

/**
 * @fileOverview An AI-powered caption suggestion generator for images.
 *
 * - generateCaptionSuggestions - A function that generates caption suggestions based on image analysis.
 * - GenerateCaptionSuggestionsInput - The input type for the generateCaptionSuggestions function.
 * - GenerateCaptionSuggestionsOutput - The return type for the generateCaptionSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCaptionSuggestionsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to generate caption suggestions for, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateCaptionSuggestionsInput = z.infer<typeof GenerateCaptionSuggestionsInputSchema>;

const GenerateCaptionSuggestionsOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('A list of caption suggestions.'),
});
export type GenerateCaptionSuggestionsOutput = z.infer<typeof GenerateCaptionSuggestionsOutputSchema>;

export async function generateCaptionSuggestions(
  input: GenerateCaptionSuggestionsInput
): Promise<GenerateCaptionSuggestionsOutput> {
  return generateCaptionSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCaptionSuggestionsPrompt',
  input: {schema: GenerateCaptionSuggestionsInputSchema},
  output: {schema: GenerateCaptionSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to generate engaging caption suggestions for photos.

  Analyze the following photo and create a list of diverse and creative caption suggestions.

  The photo is represented by the following data URI: {{media url=photoDataUri}}

  Provide a variety of options to cater to different styles and preferences.
  Do not include hashtags in the generated captions.
  Return the suggestions as a JSON array of strings.
  `,
});

const generateCaptionSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateCaptionSuggestionsFlow',
    inputSchema: GenerateCaptionSuggestionsInputSchema,
    outputSchema: GenerateCaptionSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
