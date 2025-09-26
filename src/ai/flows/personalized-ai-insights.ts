'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized AI insights
 * based on user's mood patterns. The flow analyzes mood data to identify correlations,
 * and offers tailored insights and actionable suggestions to improve coping mechanisms,
 * mindfulness practices, and overall productivity.
 *
 * - personalizedAIInsights - A function that generates personalized insights based on user data.
 * - PersonalizedAIInsightsInput - The input type for the personalizedAIInsights function.
 * - PersonalizedAIInsightsOutput - The return type for the personalizedAIInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedAIInsightsInputSchema = z.object({
  moodData: z.string().describe('A string containing the user mood data.'),
  userContext: z
    .string()
    .optional()
    .describe('Additional user context or information.'),
});
export type PersonalizedAIInsightsInput = z.infer<typeof PersonalizedAIInsightsInputSchema>;

const PersonalizedAIInsightsOutputSchema = z.object({
  insights: z
    .string()
    .describe('Personalized insights and suggestions based on mood patterns.'),
});
export type PersonalizedAIInsightsOutput = z.infer<typeof PersonalizedAIInsightsOutputSchema>;

export async function personalizedAIInsights(input: PersonalizedAIInsightsInput): Promise<PersonalizedAIInsightsOutput> {
  return personalizedAIInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedAIInsightsPrompt',
  input: {schema: PersonalizedAIInsightsInputSchema},
  output: {schema: PersonalizedAIInsightsOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized insights and actionable suggestions based on user mood data.

  Analyze the following mood data and identify potential triggers and correlations. Provide tailored insights and actionable suggestions to improve coping mechanisms, mindfulness practices, and overall productivity.

  Mood Data: {{{moodData}}}

  Additional User Context: {{{userContext}}}

  Based on this information, provide personalized insights and suggestions in a clear and concise manner.
  Be friendly and encouraging in your tone.
  Limit the response to under 200 words.
  `,
});

const personalizedAIInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedAIInsightsFlow',
    inputSchema: PersonalizedAIInsightsInputSchema,
    outputSchema: PersonalizedAIInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
