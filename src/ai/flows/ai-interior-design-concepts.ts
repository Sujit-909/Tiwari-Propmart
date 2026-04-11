'use server';
/**
 * @fileOverview A Genkit flow for generating interior design concepts based on a floor plan.
 *
 * - aiInteriorDesignConcepts - A function that generates interior design concepts.
 * - AIInteriorDesignConceptsInput - The input type for the aiInteriorDesignConcepts function.
 * - AIInteriorDesignConceptsOutput - The return type for the aiInteriorDesignConcepts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

// Input Schema
const AIInteriorDesignConceptsInputSchema = z.object({
  floorPlanDataUri: z.string().describe(
    "A data URI of the floor plan image, including MIME type and Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
  designStyles: z.array(z.string()).describe('List of desired design styles (e.g., Modern, Scandinavian, Traditional, Luxury).'),
  roomTypes: z.array(z.string()).describe('List of room types to design (e.g., Living Room, Bedroom, Kitchen, Bathroom).'),
});
export type AIInteriorDesignConceptsInput = z.infer<typeof AIInteriorDesignConceptsInputSchema>;

// Output Schema for a single room design with costs
const RoomDesignOutputSchema = z.object({
  designDescription: z.string().describe('A detailed text description of the room design for the given style.'),
  materialCostEstimate: z.string().describe('Estimated cost for materials (e.g., flooring, paint, lighting) in INR, e.g., "₹50,000".'),
  furnitureCostEstimate: z.string().describe('Estimated cost for furniture and decor in INR, e.g., "₹120,000".'),
});

// Overall Output Schema
const AIInteriorDesignConceptsOutputSchema = z.object({
  designConcepts: z.array(
    z.object({
      style: z.string().describe('The applied design style.'),
      roomDesigns: z.array(
        z.object({
          roomName: z.string().describe('The name of the room.'),
          designDescription: z.string().describe('A detailed text description of the room design for the given style.'),
          materialCostEstimate: z.string().describe('Estimated cost for materials (e.g., flooring, paint, lighting) in INR.'),
          furnitureCostEstimate: z.string().describe('Estimated cost for furniture and decor in INR.'),
          visualSuggestion: z.string().optional().describe('A data URI of the AI-generated visual suggestion for the room, including MIME type and Base64 encoding.'),
        })
      ),
    })
  ),
});
export type AIInteriorDesignConceptsOutput = z.infer<typeof AIInteriorDesignConceptsOutputSchema>;

const roomDesignAndCostPrompt = ai.definePrompt({
  name: 'roomDesignAndCostPrompt',
  input: {
    schema: z.object({
      floorPlanDataUri: z.string(),
      designStyle: z.string(),
      roomType: z.string(),
    }),
  },
  output: {
    schema: RoomDesignOutputSchema,
  },
  prompt: `You are an expert interior designer specializing in Indian real estate.
Given a floor plan, a specific room type, and a desired design style, generate a detailed interior design concept.
Consider the layout, size, and potential functionality suggested by the floor plan for the specified room.
Provide a descriptive text for the design and estimated costs for materials and furniture relevant to the Indian market, in INR.
Be specific about the elements that would be present in the room.

Design Style: {{{designStyle}}}
Room Type: {{{roomType}}}

Floor Plan: {{media url=floorPlanDataUri}}

Output should be a JSON object with:
- designDescription: A detailed description of the design, including colors, textures, furniture types, lighting, and overall mood, suitable for generating a visual.
- materialCostEstimate: An estimate for materials like flooring, paint, wall treatments, lighting fixtures, etc., in INR (e.g., "₹50,000").
- furnitureCostEstimate: An estimate for main furniture pieces, built-ins, and decor items in INR (e.g., "₹120,000").
`,
});

const aiInteriorDesignConceptsFlow = ai.defineFlow(
  {
    name: 'aiInteriorDesignConceptsFlow',
    inputSchema: AIInteriorDesignConceptsInputSchema,
    outputSchema: AIInteriorDesignConceptsOutputSchema,
  },
  async (input) => {
    const designConcepts: AIInteriorDesignConceptsOutput['designConcepts'] = [];

    for (const style of input.designStyles) {
      const roomDesigns: AIInteriorDesignConceptsOutput['designConcepts'][number]['roomDesigns'] = [];

      for (const room of input.roomTypes) {
        // Generate text description and cost estimates using the prompt
        const {output: textOutput} = await roomDesignAndCostPrompt({
          floorPlanDataUri: input.floorPlanDataUri,
          designStyle: style,
          roomType: room,
        });

        let visualSuggestion: string | undefined;
        if (textOutput?.designDescription) {
          try {
            // Generate visual suggestion using a text-to-image model
            const {media} = await ai.generate({
              model: googleAI.model('imagen-4.0-fast-generate-001'),
              prompt: `Generate an interior design visual for a ${room} in ${style} style, based on the following description: ${textOutput.designDescription}. Ensure it is realistic and appealing. Focus on the furniture and decor described.`,
            });
            visualSuggestion = media?.url;
          } catch (error) {
            console.error(`Failed to generate visual for ${room} in ${style} style:`, error);
            visualSuggestion = undefined;
          }
        }

        roomDesigns.push({
          roomName: room,
          designDescription: textOutput?.designDescription || 'Could not generate design description.',
          materialCostEstimate: textOutput?.materialCostEstimate || 'N/A',
          furnitureCostEstimate: textOutput?.furnitureCostEstimate || 'N/A',
          visualSuggestion: visualSuggestion,
        });
      }

      designConcepts.push({
        style: style,
        roomDesigns: roomDesigns,
      });
    }

    return {designConcepts};
  }
);

export async function aiInteriorDesignConcepts(
  input: AIInteriorDesignConceptsInput
): Promise<AIInteriorDesignConceptsOutput> {
  return aiInteriorDesignConceptsFlow(input);
}
