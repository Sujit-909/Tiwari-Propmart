'use server';
/**
 * @fileOverview A Genkit flow for generating custom rental agreement clauses using AI.
 *
 * - generateRentalClauses - A function that generates legal clauses based on user requirements.
 * - GenerateRentalClausesInput - The input type for the generateRentalClauses function.
 * - GenerateRentalClausesOutput - The return type for the generateRentalClauses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRentalClausesInputSchema = z.object({
  query: z.string().describe('The user\'s requirement for custom rental clauses (e.g., "I want a clause about balcony safety and heavy appliance maintenance").'),
});
export type GenerateRentalClausesInput = z.infer<typeof GenerateRentalClausesInputSchema>;

const GenerateRentalClausesOutputSchema = z.object({
  suggestedClauses: z.array(z.string()).describe('A list of professionally drafted legal clauses based on the user\'s input.'),
});
export type GenerateRentalClausesOutput = z.infer<typeof GenerateRentalClausesOutputSchema>;

const generateRentalClausesPrompt = ai.definePrompt({
  name: 'generateRentalClausesPrompt',
  input: {schema: GenerateRentalClausesInputSchema},
  output: {schema: GenerateRentalClausesOutputSchema},
  prompt: `You are an expert legal advisor specializing in Indian Real Estate law. 
Your task is to draft professional, legally sound rental agreement clauses based on the user's specific requirements.

The clauses should be:
1. Concise but legally thorough.
2. Fair to both parties unless specified otherwise.
3. Compliant with standard Indian rental norms.

User Requirement: {{{query}}}

Please provide a list of suggested clauses in a JSON array format.`,
});

const generateRentalClausesFlow = ai.defineFlow(
  {
    name: 'generateRentalClausesFlow',
    inputSchema: GenerateRentalClausesInputSchema,
    outputSchema: GenerateRentalClausesOutputSchema,
  },
  async (input) => {
    const {output} = await generateRentalClausesPrompt(input);
    if (!output) {
      throw new Error('Failed to generate suggested clauses.');
    }
    return output;
  }
);

export async function generateRentalClauses(input: GenerateRentalClausesInput): Promise<GenerateRentalClausesOutput> {
  return generateRentalClausesFlow(input);
}
