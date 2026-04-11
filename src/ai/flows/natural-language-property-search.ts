'use server';
/**
 * @fileOverview A Genkit flow for parsing natural language property search queries into structured filters.
 *
 * - naturalLanguagePropertySearch - A function that handles the natural language property search process.
 * - NaturalLanguagePropertySearchInput - The input type for the naturalLanguagePropertySearch function.
 * - NaturalLanguagePropertySearchOutput - The return type for the naturalLanguagePropertySearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NaturalLanguagePropertySearchInputSchema = z.object({
  query: z.string().describe('The natural language property search query (e.g., "3BHK near metro in Bandra under 2Cr west-facing with parking").'),
});
export type NaturalLanguagePropertySearchInput = z.infer<typeof NaturalLanguagePropertySearchInputSchema>;

const NaturalLanguagePropertySearchOutputSchema = z.object({
  propertyType: z.enum(['buy', 'rent', 'commercial', 'new projects']).optional().describe('Type of property being searched (buy, rent, commercial, or new projects).'),
  bhk: z.number().optional().describe('Number of bedrooms, hall, kitchen (BHK).'),
  location: z.string().optional().describe('Primary location (city, locality, area).'),
  maxPrice: z.number().optional().describe('Maximum budget in INR. If mentioned in Crores (Cr) or Lakhs (L), convert to basic INR unit (e.g., 2Cr becomes 20000000).'),
  minPrice: z.number().optional().describe('Minimum budget in INR. If mentioned in Crores (Cr) or Lakhs (L), convert to basic INR unit.'),
  facing: z.string().optional().describe('Direction the property is facing (e.g., "west", "east").'),
  amenities: z.array(z.string()).optional().describe('List of desired amenities (e.g., "parking", "swimming pool", "near metro station").'),
  minAreaSqFt: z.number().optional().describe('Minimum area in square feet.'),
  maxAreaSqFt: z.number().optional().describe('Maximum area in square feet.'),
  reraApproved: z.boolean().optional().describe('Whether the property needs to be RERA approved.'),
  age: z.string().optional().describe('Age of the property (e.g., "new", "resale", "under 5 years").'),
  keywords: z.array(z.string()).optional().describe('Any other keywords not captured in structured fields.'),
}).describe('Structured search filters extracted from a natural language property query.');
export type NaturalLanguagePropertySearchOutput = z.infer<typeof NaturalLanguagePropertySearchOutputSchema>;

export async function naturalLanguagePropertySearch(input: NaturalLanguagePropertySearchInput): Promise<NaturalLanguagePropertySearchOutput> {
  return naturalLanguagePropertySearchFlow(input);
}

const naturalLanguagePropertySearchPrompt = ai.definePrompt({
  name: 'naturalLanguagePropertySearchPrompt',
  input: {schema: NaturalLanguagePropertySearchInputSchema},
  output: {schema: NaturalLanguagePropertySearchOutputSchema},
  prompt: `You are an AI assistant specialized in parsing natural language Indian real estate queries into structured JSON filters.
Your task is to extract property search criteria from the user's conversational query and format them into a JSON object matching the provided schema.
Be precise in converting currency values like 'Cr' (Crore = 10,000,000) and 'Lakh' (Lakh = 100,000) into numerical INR values for 'maxPrice' and 'minPrice'.
Identify the 'propertyType' if specified (buy, rent, commercial, new projects).
If an amenity like 'near metro' is mentioned, extract 'metro station' or similar into the 'amenities' array.
If a direction like 'west-facing' is mentioned, extract 'west' into the 'facing' field.
If no specific value is provided for an optional field, omit it from the JSON output.

User Query: {{{query}}}`,
});

const naturalLanguagePropertySearchFlow = ai.defineFlow(
  {
    name: 'naturalLanguagePropertySearchFlow',
    inputSchema: NaturalLanguagePropertySearchInputSchema,
    outputSchema: NaturalLanguagePropertySearchOutputSchema,
  },
  async (input) => {
    const {output} = await naturalLanguagePropertySearchPrompt(input);
    if (!output) {
      throw new Error('Failed to parse natural language query.');
    }
    return output;
  },
);
