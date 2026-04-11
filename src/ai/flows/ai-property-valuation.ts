'use server';
/**
 * @fileOverview A Genkit flow for AI property valuation.
 *
 * - aiPropertyValuation - A function that handles the AI-suggested property valuation process.
 * - AIPropertyValuationInput - The input type for the aiPropertyValuation function.
 * - AIPropertyValuationOutput - The return type for the aiPropertyValuation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIPropertyValuationInputSchema = z.object({
  propertyType: z.enum(['apartment', 'independent_house', 'villa', 'plot', 'commercial_office', 'commercial_shop', 'commercial_warehouse']).describe('The type of the property (e.g., apartment, villa, commercial_office).'),
  bhk: z.string().optional().describe('Bedroom, Hall, Kitchen configuration (e.g., "3BHK", "2RK").'),
  areaSqFt: z.number().positive().describe('The area of the property in square feet.'),
  city: z.string().describe('The city where the property is located.'),
  locality: z.string().describe('The specific locality or neighborhood within the city.'),
  ageOfPropertyYears: z.number().int().min(0).optional().describe('The age of the property in years.'),
  floorLevel: z.number().int().min(0).optional().describe('For apartments, the floor number.'),
  facing: z.enum(['North', 'South', 'East', 'West', 'North-East', 'North-West', 'South-East', 'South-West']).optional().describe('The direction the property unit faces.'),
  numberOfBathrooms: z.number().int().min(1).optional().describe('The number of bathrooms in the property.'),
  hasParking: z.boolean().optional().describe('Whether the property includes parking.'),
  hasGym: z.boolean().optional().describe('Whether the property has a gym facility.'),
  hasSwimmingPool: z.boolean().optional().describe('Whether the property has a swimming pool.'),
  hasPowerBackup: z.boolean().optional().describe('Whether the property has power backup.'),
  isGatedCommunity: z.boolean().optional().describe('Whether the property is part of a gated community.'),
  isRERAApproved: z.boolean().optional().describe('Whether the property is RERA approved.'),
});
export type AIPropertyValuationInput = z.infer<typeof AIPropertyValuationInputSchema>;

const AIPropertyValuationOutputSchema = z.object({
  estimatedValueINR: z.number().positive().describe('The AI-suggested market value of the property in Indian Rupees.'),
  minRangeValueINR: z.number().positive().describe('The lower bound of the estimated market value range in Indian Rupees.'),
  maxRangeValueINR: z.number().positive().describe('The upper bound of the estimated market value range in Indian Rupees.'),
  confidenceLevel: z.enum(['High', 'Medium', 'Low']).describe('The AI model\u0027s confidence level in the provided valuation.'),
  factorsConsidered: z.array(z.string()).describe('Key factors that influenced the valuation.'),
  justification: z.string().describe('A brief explanation and justification for the estimated valuation, including market trends and comparable properties.'),
});
export type AIPropertyValuationOutput = z.infer<typeof AIPropertyValuationOutputSchema>;

export async function aiPropertyValuation(input: AIPropertyValuationInput): Promise<AIPropertyValuationOutput> {
  return aiPropertyValuationFlow(input);
}

const aiPropertyValuationPrompt = ai.definePrompt({
  name: 'aiPropertyValuationPrompt',
  input: { schema: AIPropertyValuationInputSchema },
  output: { schema: AIPropertyValuationOutputSchema },
  prompt: `You are an expert Indian real estate valuer. Your task is to provide an estimated market value for a property, along with a reasonable price range, considering various market signals.
The valuation should reflect current Indian real estate trends, locality-specific data, and property features.

Consider the following details for the property:
Property Type: {{{propertyType}}}
{{#if bhk}}BHK: {{{bhk}}}{{/if}}
Area: {{{areaSqFt}}} sq.ft.
City: {{{city}}}
Locality: {{{locality}}}
{{#if ageOfPropertyYears}}Age of Property: {{{ageOfPropertyYears}}} years.{{/if}}
{{#if floorLevel}}Floor Level: {{{floorLevel}}}.{{/if}}
{{#if facing}}Facing: {{{facing}}}.{{/if}}
{{#if numberOfBathrooms}}Number of Bathrooms: {{{numberOfBathrooms}}} bathrooms.{{/if}}
{{#if hasParking}}Has Parking: Yes.{{/if}}
{{#if hasGym}}Has Gym: Yes.{{/if}}
{{#if hasSwimmingPool}}Has Swimming Pool: Yes.{{/if}}
{{#if hasPowerBackup}}Has Power Backup: Yes.{{/if}}
{{#if isGatedCommunity}}Is in a Gated Community: Yes.{{/if}}
{{#if isRERAApproved}}Is RERA Approved: Yes.{{/if}}

Please provide the output in the specified JSON format, including a precise estimated value, a min/max range, a confidence level, key factors considered, and a brief justification.
`,
});

const aiPropertyValuationFlow = ai.defineFlow(
  {
    name: 'aiPropertyValuationFlow',
    inputSchema: AIPropertyValuationInputSchema,
    outputSchema: AIPropertyValuationOutputSchema,
  },
  async (input) => {
    const { output } = await aiPropertyValuationPrompt(input);
    if (!output) {
      throw new Error('Failed to get a valid valuation output.');
    }
    return output;
  }
);
