'use server';
/**
 * @fileOverview A Genkit flow for assessing home loan eligibility.
 *
 * - checkLoanEligibility - A function that evaluates loan eligibility based on user financials.
 * - LoanEligibilityInput - The input type for the checkLoanEligibility function.
 * - LoanEligibilityOutput - The return type for the checkLoanEligibility function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LoanEligibilityInputSchema = z.object({
  monthlyIncome: z.number().positive().describe('The user\'s gross monthly income in INR.'),
  age: z.number().int().min(18).max(70).describe('The age of the primary applicant.'),
  monthlyObligations: z.number().min(0).describe('Total existing monthly EMI obligations in INR.'),
  requestedAmount: z.number().positive().describe('The home loan amount being requested in INR.'),
  tenureYears: z.number().int().min(1).max(30).describe('The desired loan tenure in years.'),
  employmentType: z.enum(['Salaried', 'Self-Employed', 'Business Owner']).describe('The employment status of the applicant.'),
});
export type LoanEligibilityInput = z.infer<typeof LoanEligibilityInputSchema>;

const LoanEligibilityOutputSchema = z.object({
  status: z.enum(['Eligible', 'Potentially Eligible', 'Ineligible']).describe('The overall eligibility status.'),
  maxEligibleAmount: z.number().describe('The maximum loan amount the applicant is likely eligible for.'),
  suggestedInterestRate: z.number().describe('Estimated annual interest rate percentage.'),
  estimatedEmi: z.number().describe('Estimated monthly installment for the requested amount.'),
  eligibleBanks: z.array(z.object({
    name: z.string(),
    logo: z.string().optional(),
    processingFee: z.string(),
    highlights: z.array(z.string()),
  })).describe('List of potential lending partners.'),
  justification: z.string().describe('Detailed explanation of the eligibility assessment.'),
  tipsForImprovement: z.array(z.string()).describe('Actions the user can take to improve eligibility.'),
});
export type LoanEligibilityOutput = z.infer<typeof LoanEligibilityOutputSchema>;

const loanEligibilityPrompt = ai.definePrompt({
  name: 'loanEligibilityPrompt',
  input: { schema: LoanEligibilityInputSchema },
  output: { schema: LoanEligibilityOutputSchema },
  prompt: `You are an expert Indian mortgage advisor. Assess the home loan eligibility for the applicant based on the provided financial details.

Consider standard Indian banking norms:
- FOIR (Fixed Obligation to Income Ratio) usually up to 50-60%.
- LTV (Loan to Value) ratios.
- Age constraints for tenure (loan must be repaid by age 60-70).
- Interest rates currently range between 8.5% to 10.5% in India.

Input Details:
Income: ₹{{{monthlyIncome}}} / month
Age: {{{age}}}
Existing Obligations: ₹{{{monthlyObligations}}} / month
Requested Amount: ₹{{{requestedAmount}}}
Tenure: {{{tenureYears}}} years
Employment: {{{employmentType}}}

Provide a comprehensive assessment in the specified JSON format. Include suggested banks (like SBI, HDFC, ICICI, Axis) with realistic processing fees and highlights.`,
});

export async function checkLoanEligibility(input: LoanEligibilityInput): Promise<LoanEligibilityOutput> {
  const { output } = await loanEligibilityPrompt(input);
  if (!output) {
    throw new Error('Failed to process loan eligibility.');
  }
  return output;
}
