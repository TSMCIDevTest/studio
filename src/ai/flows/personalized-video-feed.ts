'use server';

/**
 * @fileOverview AI flow for personalizing the video feed based on user activity.
 *
 * - personalizeVideoFeed - A function that returns personalized video recommendations.
 * - PersonalizeVideoFeedInput - The input type for the personalizeVideoFeed function.
 * - PersonalizeVideoFeedOutput - The return type for the personalizeVideoFeed function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeVideoFeedInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  viewingHistory: z
    .array(z.string())
    .describe('List of video IDs the user has viewed.'),
  likedVideos: z.array(z.string()).describe('List of video IDs the user liked.'),
  comments: z
    .array(z.string())
    .describe('List of comments the user has posted.'),
});
export type PersonalizeVideoFeedInput = z.infer<
  typeof PersonalizeVideoFeedInputSchema
>;

const PersonalizeVideoFeedOutputSchema = z.object({
  recommendedVideoIds: z
    .array(z.string())
    .describe('List of video IDs recommended for the user.'),
});
export type PersonalizeVideoFeedOutput = z.infer<
  typeof PersonalizeVideoFeedOutputSchema
>;

export async function personalizeVideoFeed(
  input: PersonalizeVideoFeedInput
): Promise<PersonalizeVideoFeedOutput> {
  return personalizeVideoFeedFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeVideoFeedPrompt',
  input: {schema: PersonalizeVideoFeedInputSchema},
  output: {schema: PersonalizeVideoFeedOutputSchema},
  prompt: `You are a video recommendation engine. Given a user's viewing history,
likes, and comments, recommend a list of video IDs that the user might enjoy.

User ID: {{{userId}}}
Viewing History: {{#if viewingHistory}}{{#each viewingHistory}}- {{{this}}}{{/each}}{{else}}No viewing history{{/if}}
Liked Videos: {{#if likedVideos}}{{#each likedVideos}}- {{{this}}}{{/each}}{{else}}No liked videos{{/if}}
Comments: {{#if comments}}{{#each comments}}- {{{this}}}{{/each}}{{else}}No comments{{/if}}

Based on this information, recommend a list of video IDs (no more than 10):
`,
});

const personalizeVideoFeedFlow = ai.defineFlow(
  {
    name: 'personalizeVideoFeedFlow',
    inputSchema: PersonalizeVideoFeedInputSchema,
    outputSchema: PersonalizeVideoFeedOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
