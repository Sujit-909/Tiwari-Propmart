'use server';
/**
 * @fileOverview This file implements the PropBot AI chat agent flow.
 *
 * - propBotAssistanceAndBooking - A function that handles user queries, provides answers, and facilitates actions like booking site visits.
 * - PropBotAssistanceAndBookingInput - The input type for the propBotAssistanceAndBooking function.
 * - PropBotAssistanceAndBookingOutput - The return type for the propBotAssistanceAndBooking function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PropBotAssistanceAndBookingInputSchema = z.object({
  query: z.string().describe('The user\'s conversational query to the PropBot AI agent.'),
});
export type PropBotAssistanceAndBookingInput = z.infer<typeof PropBotAssistanceAndBookingInputSchema>;

const PropBotAssistanceAndBookingOutputSchema = z.object({
  response: z.string().describe('The conversational response from the PropBot AI agent, or a message confirming a tool action.'),
});
export type PropBotAssistanceAndBookingOutput = z.infer<typeof PropBotAssistanceAndBookingOutputSchema>;

// Tool: bookSiteVisit
const bookSiteVisitTool = ai.defineTool(
  {
    name: 'bookSiteVisit',
    description: 'Books a site visit for a property at a specified date and time, integrating with the user\'s calendar. Requires property ID, desired date, time, and user\'s email.',
    inputSchema: z.object({
      propertyId: z.string().describe('The unique identifier of the property for which to book a visit (e.g., "PV12345").'),
      date: z.string().describe('The desired date for the site visit in YYYY-MM-DD format (e.g., "2023-12-25").'),
      time: z.string().describe('The desired time for the site visit in HH:MM format (24-hour, e.g., "14:30").'),
      userEmail: z.string().email().describe('The email address of the user booking the visit to send a calendar invite and confirmation (e.g., "john.doe@example.com").')
    }),
    outputSchema: z.string().describe('Confirmation message for the booked visit.')
  },
  async (input) => {
    // In a real application, this would call an external service (e.g., Google Calendar API, a booking service).
    console.log(`Attempting to book site visit for property ${input.propertyId} on ${input.date} at ${input.time} for user ${input.userEmail}`);
    // Simulate an API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return `Successfully scheduled your site visit for Property ID: ${input.propertyId} on ${input.date} at ${input.time}. A calendar invite and confirmation have been sent to ${input.userEmail}.`;
  }
);

const propBotAssistanceAndBookingFlow = ai.defineFlow(
  {
    name: 'propBotAssistanceAndBookingFlow',
    inputSchema: PropBotAssistanceAndBookingInputSchema,
    outputSchema: PropBotAssistanceAndBookingOutputSchema,
  },
  async (input) => {
    const modelResponse = await ai.generate({
      model: 'googleai/gemini-2.5-flash', // Uses the model specified in genkit.ts for conversational tasks.
      prompt: [
        {
          text: `You are PropBot, an AI assistant for PropVerse, an Indian real estate portal. Your goal is to help users find properties, answer their questions, and assist with tasks like booking site visits.\n\nHere are your capabilities:\n- Answer general questions about properties, localities, and the real estate market.\n- Book site visits for properties using the 'bookSiteVisit' tool.\n\nWhen a user asks to book a site visit, you MUST obtain the property ID (e.g., "PV12345"), the desired date (in YYYY-MM-DD format, e.g., "2023-12-25"), the desired time (in HH:MM 24-hour format, e.g., "14:30"), and the user's email address (e.g., "john.doe@example.com"). Once you have all this information, you MUST use the 'bookSiteVisit' tool with the exact arguments. If any information is missing, politely ask the user to provide it.\n\nCurrent user query: ${input.query}`,
        },
      ],
      tools: [bookSiteVisitTool], // Make the tool available to the LLM
    });

    if (modelResponse.toolCalls?.length) {
      const toolCall = modelResponse.toolCalls[0];
      if (toolCall.name === bookSiteVisitTool.name) {
        try {
          // Execute the tool with the arguments provided by the LLM
          const toolOutput = await bookSiteVisitTool.execute(toolCall.args);
          return { response: toolOutput };
        } catch (error: any) {
          // Handle errors during tool execution or schema validation
          return { response: `I encountered an error trying to book the site visit: ${error.message}` };
        }
      }
    }

    const responseText = modelResponse.text();
    if (!responseText) {
      // This case might occur if the model intended a tool call but it failed,
      // or if there was no direct text response for other reasons.
      return { response: "I couldn't process that request. Can you please rephrase or provide more details?" };
    }

    return { response: responseText };
  }
);

export async function propBotAssistanceAndBooking(input: PropBotAssistanceAndBookingInput): Promise<PropBotAssistanceAndBookingOutput> {
  return propBotAssistanceAndBookingFlow(input);
}
