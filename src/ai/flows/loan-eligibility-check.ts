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
  propertyAmountLacs: z.number().describe('The value of the property in Lacs (INR).'),
  requestedAmount: z.number().describe('The loan amount requested in INR.'),
  tenureYears: z.number().int().min(1).max(30).describe('Desired loan tenure in years.'),
  propertyIdentified: z.boolean().describe('Whether the property has been identified.'),
  location: z.object({
    country: z.string(),
    district: z.string(),
    city: z.string(),
    pincode: z.string(),
  }),
  personal: z.object({
    fullName: z.string(),
    mobileNumber: z.string().describe('The mobile number of the applicant.'),
    emailId: z.string().email().describe('The email ID of the applicant.'),
    age: z.number().int().min(18).max(75),
    gender: z.enum(['Male', 'Female', 'Other']),
    isNRI: z.boolean().describe('Whether the applicant is an NRI.'),
  }),
  professional: z.object({
    type: z.enum(['Salaried', 'Self-Employed', 'Retired', 'Home Maker', 'Business Owner']),
    companyName: z.string().optional(),
    monthlySalaryK: z.number().describe('Monthly salary in thousands (INR).'),
    existingEMI: z.number().describe('Total existing monthly EMI obligations in INR.'),
  }),
});
export type LoanEligibilityInput = z.infer<typeof LoanEligibilityInputSchema>;

const LoanEligibilityOutputSchema = z.object({
  status: z.enum(['Eligible', 'Potentially Eligible', 'Ineligible']).describe('The overall eligibility status.'),
  maxEligibleAmount: z.number().describe('The maximum loan amount the applicant is likely eligible for.'),
  suggestedInterestRate: z.number().describe('Estimated annual interest rate percentage.'),
  estimatedEmi: z.number().describe('Estimated monthly installment for the requested amount.'),
  eligibleBanks: z.array(z.object({
    name: z.string(),
    logoUrl: z.string().describe('Placeholder URL for bank logo.'),
    interestRate: z.string().describe('ROI range, e.g., "8.50% - 9.25%".'),
    maxTenure: z.string().describe('Max tenure allowed, e.g., "30 Years".'),
    processingFee: z.string(),
    highlights: z.array(z.string()),
  })).describe('List of potential lending partners with specific offers.'),
  justification: z.string().describe('Detailed explanation of the eligibility assessment.'),
  tipsForImprovement: z.array(z.string()).describe('Actions the user can take to improve eligibility.'),
});
export type LoanEligibilityOutput = z.infer<typeof LoanEligibilityOutputSchema>;

const loanEligibilityPrompt = ai.definePrompt({
  name: 'loanEligibilityPrompt',
  input: { schema: LoanEligibilityInputSchema },
  output: { schema: LoanEligibilityOutputSchema },
  prompt: `You are an expert Indian mortgage advisor. Assess the home loan eligibility for the applicant based on the provided financial and personal details.

Consider standard Indian banking norms:
- FOIR (Fixed Obligation to Income Ratio) usually up to 50-60%.
- LTV (Loan to Value) ratios (Property Value: ₹{{{propertyAmountLacs}}} Lacs).
- Age constraints for tenure (loan must be repaid by age 60-75).
- Interest rates currently range between 8.5% to 10.5% in India.
- Profession factors (Salaried vs Business Owner vs Retired).

Input Details:
Applicant: {{{personal.fullName}}} ({{{personal.age}}}yr, {{{personal.gender}}})
Contact: {{{personal.mobileNumber}}} | {{{personal.emailId}}}
Status: {{#if personal.isNRI}}NRI{{else}}Resident Indian{{/if}}
Profession: {{{professional.type}}} {{#if professional.companyName}}at {{{professional.companyName}}}{{/if}}
Income: ₹{{{professional.monthlySalaryK}}}K / month
Obligations: ₹{{{professional.existingEMI}}} / month
Loan Requested: ₹{{{requestedAmount}}} for {{{tenureYears}}} years
Location: {{{location.city}}}, {{{location.district}}}, {{{location.country}}} ({{{location.pincode}}})

Provide a comprehensive assessment in the specified JSON format. Ensure eligibleBanks includes specific ROI and Tenure details for at least 3-4 major Indian banks (like SBI, HDFC, ICICI, Axis).`,
});

export async function checkLoanEligibility(input: LoanEligibilityInput): Promise<LoanEligibilityOutput> {
  const { output } = await loanEligibilityPrompt(input);
  if (!output) {
    throw new Error('Failed to process loan eligibility.');
  }
  return output;
}
