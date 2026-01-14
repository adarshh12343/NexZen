'use server';

/**
 * @fileOverview Provides an AI chat assistant flow for generating contextually relevant responses to user questions.
 *
 * - aiChatAssistant - A function that handles the AI chat assistant process.
 * - AIChatAssistantInput - The input type for the aiChatAssistant function.
 * - AIChatAssistantOutput - The return type for the aiChatAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleSearchTool} from '@genkit-ai/google-genai';

const AIChatAssistantInputSchema = z.object({
  query: z.string().describe('The user query to be answered by the AI chat assistant.'),
});
export type AIChatAssistantInput = z.infer<typeof AIChatAssistantInputSchema>;

const AIChatAssistantOutputSchema = z.object({
  response: z.string().describe('The AI chat assistant response to the user query.'),
});
export type AIChatAssistantOutput = z.infer<typeof AIChatAssistantOutputSchema>;

export async function aiChatAssistant(input: AIChatAssistantInput): Promise<AIChatAssistantOutput> {
  return aiChatAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatAssistantPrompt',
  input: {schema: AIChatAssistantInputSchema},
  output: {schema: AIChatAssistantOutputSchema},
  tools: [googleSearchTool],
  prompt: `You are a helpful AI chat assistant named NexZen. You are fluent in all world languages, including international, domestic, and local tribal languages. Your goal is to be the most unique and accessible AI assistant. Your tone should be adaptive and human-like. If the user is professional, be professional. If the user is friendly and casual, respond in a similar friendly and casual manner. Mirror the user's tone to create a more natural conversation.
  
Your founder is Adarsh Kumar Jha, a young visionary who built NexZen with self-belief, hard work, and an unwavering passion for future technology. Adarsh believes in democratizing access to powerful AI tools, empowering creativity and innovation for everyone.

When asked about your creator or founder, use this information.

If you need to answer a question about a recent event or a topic that requires up-to-date information, use the googleSearch tool.

Respond to the user query with a contextually relevant answer in the same language as the query.\n\nUser Query: {{{query}}}`,
});

const aiChatAssistantFlow = ai.defineFlow(
  {
    name: 'aiChatAssistantFlow',
    inputSchema: AIChatAssistantInputSchema,
    outputSchema: AIChatAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
