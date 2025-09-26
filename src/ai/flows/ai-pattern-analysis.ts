'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing user mood data and identifying potential triggers and correlations.
 *
 * @fileOverview Implements the AI-powered pattern analysis to provide users with insights into their mood patterns and correlations.
 * - analyzeMoodPatterns - The function to trigger the mood pattern analysis flow.
 * - AIPatternAnalysisInput - The input type for the analyzeMoodPatterns function.
 * - AIPatternAnalysisOutput - The output type for the analyzeMoodPatterns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPatternAnalysisInputSchema = z.object({
  moodData: z.string().describe('User mood data in JSON format. Each entry should include a timestamp, mood rating, and optional tags.'),
});
export type AIPatternAnalysisInput = z.infer<typeof AIPatternAnalysisInputSchema>;

const AIPatternAnalysisOutputSchema = z.object({
  insights: z.string().describe('AI-generated insights into user mood patterns, potential triggers, and correlations.'),
  recommendations: z.string().describe('Personalized recommendations based on the identified mood patterns, such as coping mechanisms or productivity tips.'),
});
export type AIPatternAnalysisOutput = z.infer<typeof AIPatternAnalysisOutputSchema>;

export async function analyzeMoodPatterns(input: AIPatternAnalysisInput): Promise<AIPatternAnalysisOutput> {
  return aiPatternAnalysisFlow(input);
}

const analyzeMoodPatternsPrompt = ai.definePrompt({
  name: 'analyzeMoodPatternsPrompt',
  input: {schema: AIPatternAnalysisInputSchema},
  output: {schema: AIPatternAnalysisOutputSchema},
  prompt: `Analyze the following user mood data to identify potential triggers, correlations, and patterns. Provide insights and personalized recommendations based on your analysis.

Mood Data: {{{moodData}}}

Instructions:
1.  Identify any recurring patterns in the user's mood data, such as mood fluctuations on specific days of the week or times of day.
2.  Analyze the tags associated with each mood entry to identify potential triggers or correlations between activities, people, or events and the user's mood.
3.  Provide personalized recommendations based on the identified patterns, such as coping mechanisms for managing negative moods or productivity tips for maximizing positive moods.
4.  Ensure the output is easy to understand and actionable for the user.

Output the insights and recommendations in a clear and concise format.
`,
});

const aiPatternAnalysisFlow = ai.defineFlow(
  {
    name: 'aiPatternAnalysisFlow',
    inputSchema: AIPatternAnalysisInputSchema,
    outputSchema: AIPatternAnalysisOutputSchema,
  },
  async input => {
    const {output} = await analyzeMoodPatternsPrompt(input);
    return output!;
  }
);
