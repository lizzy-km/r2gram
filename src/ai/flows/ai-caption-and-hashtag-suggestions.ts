'use server';
/**
 * @fileOverview This file provides an AI agent for generating caption and hashtag suggestions for social media posts.
 *
 * - aiCaptionAndHashtagSuggestions - A function that generates caption and hashtag suggestions.
 * - AiCaptionAndHashtagSuggestionsInput - The input type for the aiCaptionAndHashtagSuggestions function.
 * - AiCaptionAndHashtagSuggestionsOutput - The return type for the aiCaptionAndHashtagSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCaptionAndHashtagSuggestionsInputSchema = z
  .object({
    photoDataUri: z
      .string()
      .optional()
      .describe(
        "A photo of the post content, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. Only provide if the post is an image." 
      ),
    videoDataUri: z
      .string()
      .optional()
      .describe(
        "A video of the post content, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. Only provide if the post is a video." 
      ),
    description: z
      .string()
      .optional()
      .describe('An optional text description of the post content for additional context.'),
  })
  .refine(data => data.photoDataUri || data.videoDataUri, {
    message: 'Either photoDataUri or videoDataUri must be provided.',
    path: ['photoDataUri', 'videoDataUri'],
  });

export type AiCaptionAndHashtagSuggestionsInput = z.infer<typeof AiCaptionAndHashtagSuggestionsInputSchema>;

const AiCaptionAndHashtagSuggestionsOutputSchema = z.object({
  captionSuggestions: z.array(z.string()).describe('A list of suggested captions for the post.'),
  hashtagSuggestions: z.array(z.string()).describe('A list of suggested hashtags for the post.'),
});
export type AiCaptionAndHashtagSuggestionsOutput = z.infer<typeof AiCaptionAndHashtagSuggestionsOutputSchema>;

export async function aiCaptionAndHashtagSuggestions(input: AiCaptionAndHashtagSuggestionsInput): Promise<AiCaptionAndHashtagSuggestionsOutput> {
  return aiCaptionAndHashtagSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'captionAndHashtagSuggestionsPrompt',
  input: {schema: AiCaptionAndHashtagSuggestionsInputSchema},
  output: {schema: AiCaptionAndHashtagSuggestionsOutputSchema},
  prompt: `You are an expert social media content creator specializing in Instagram posts. Your task is to generate engaging caption and highly relevant hashtag suggestions for a user's post.

Generate 3-5 distinct caption suggestions, each concise and appealing. Also, generate 5-10 relevant and trending hashtag suggestions that will increase the post's visibility and engagement.

Base your suggestions on the provided content. If a description is given, use it to further refine your suggestions.

{{#if description}}
Context/Description: {{{description}}}
{{/if}}

{{#if photoDataUri}}
Photo Content: {{media url=photoDataUri}}
{{/if}}

{{#if videoDataUri}}
Video Content: {{media url=videoDataUri}}
{{/if}}`,
});

const aiCaptionAndHashtagSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiCaptionAndHashtagSuggestionsFlow',
    inputSchema: AiCaptionAndHashtagSuggestionsInputSchema,
    outputSchema: AiCaptionAndHashtagSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
