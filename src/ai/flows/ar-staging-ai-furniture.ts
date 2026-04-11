'use server';
/**
 * @fileOverview This file defines a Genkit flow for augmented reality (AR) staging with AI-generated furniture.
 * It takes an empty room photo and a desired furniture style, then generates an image with furniture staged in the room.
 *
 * - arStagingWithAIFurniture - A function that handles the AR staging process.
 * - ARStagingWithAIFurnitureInput - The input type for the arStagingWithAIFurniture function.
 * - ARStagingWithAIFurnitureOutput - The return type for the arStagingWithAIFurniture function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ARStagingWithAIFurnitureInputSchema = z.object({
  roomPhotoDataUri: z
    .string()
    .describe(
      "A photo of an empty room, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  furnitureStyle: z
    .string()
    .describe(
      "The desired furniture style to generate (e.g., 'Modern', 'Scandinavian', 'Traditional', 'Luxury')."
    ),
});
export type ARStagingWithAIFurnitureInput = z.infer<
  typeof ARStagingWithAIFurnitureInputSchema
>;

const ARStagingWithAIFurnitureOutputSchema = z.object({
  stagedRoomPhotoDataUri: z
    .string()
    .describe(
      "A data URI of the generated room photo with AI-generated furniture staged in the specified style. Format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ARStagingWithAIFurnitureOutput = z.infer<
  typeof ARStagingWithAIFurnitureOutputSchema
>;

export async function arStagingWithAIFurniture(
  input: ARStagingWithAIFurnitureInput
): Promise<ARStagingWithAIFurnitureOutput> {
  return arStagingWithAIFurnitureFlow(input);
}

const arStagingWithAIFurnitureFlow = ai.defineFlow(
  {
    name: 'arStagingWithAIFurnitureFlow',
    inputSchema: ARStagingWithAIFurnitureInputSchema,
    outputSchema: ARStagingWithAIFurnitureOutputSchema,
  },
  async (input) => {
    const { roomPhotoDataUri, furnitureStyle } = input;

    // Use gemini-2.5-flash-image for image-to-image generation/editing
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image',
      prompt: [
        { media: { url: roomPhotoDataUri } },
        {
          text: `Generate an image of this room with furniture in a ${furnitureStyle} style. The room should look furnished and aesthetically pleasing, maintaining the original room structure and lighting. Focus on generating furniture that fits naturally within the existing room perspective and proportions.`,
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // Both TEXT and IMAGE are required for gemini-2.5-flash-image
      },
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate staged room photo. No media was returned.');
    }

    return {
      stagedRoomPhotoDataUri: media.url,
    };
  }
);
