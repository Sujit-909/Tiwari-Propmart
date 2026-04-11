'use server';
/**
 * @fileOverview A Genkit flow for generating a Legal Health Report for a property.
 *
 * - generateLegalHealthReport - A function that generates a comprehensive legal health report.
 * - LegalHealthReportInput - The input type for the generateLegalHealthReport function.
 * - LegalHealthReportOutput - The return type for the generateLegalHealthReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LegalHealthReportInputSchema = z.object({
  propertyName: z.string().describe('The name of the property or project for which to generate the report.'),
  propertyAddress: z.string().describe('The full address of the property or project.'),
});
export type LegalHealthReportInput = z.infer<typeof LegalHealthReportInputSchema>;

const LegalHealthReportOutputSchema = z.object({
  riskScore: z.enum(['Low', 'Medium', 'High']).describe('An AI-derived risk score for the property.'),
  reportSummary: z.string().describe('A summary of the legal health report findings.'),
  reraStatus: z.object({
    isRegistered: z.boolean().describe('Whether the project is registered with RERA.'),
    status: z.string().describe('The RERA registration status (e.g., "Registered", "Under Review", "Complaints Filed").'),
    complaintsCount: z.number().describe('Number of complaints filed against the project/builder in RERA.'),
    delayedPossession: z.boolean().describe('Whether there are reports of delayed possession for the project.'),
  }).describe('Details about the RERA registration status.'),
  encumbranceStatus: z.object({
    hasEncumbrance: z.boolean().describe('Whether there are any financial or legal claims against the property.'),
    details: z.string().describe('Description of any encumbrances found, or "None" if clear.'),
  }).describe('Details about any encumbrances on the property.'),
  litigationHistory: z.object({
    hasLitigation: z.boolean().describe('Whether the builder or property has a history of litigation.'),
    casesCount: z.number().describe('Number of known litigation cases.'),
    ncltFilings: z.boolean().describe('Whether the builder has NCLT insolvency filings.'),
    details: z.string().describe('Description of any litigation history, or "None" if clear.'),
  }).describe('Details about the litigation history of the builder/property.'),
  pdfReportLink: z.string().url().describe('A URL to the downloadable PDF report. This is a placeholder and should ideally link to a generated PDF.'),
});
export type LegalHealthReportOutput = z.infer<typeof LegalHealthReportOutputSchema>;

const legalHealthReportPrompt = ai.definePrompt({
  name: 'legalHealthReportPrompt',
  input: {schema: LegalHealthReportInputSchema.extend({
    simulatedReraStatus: z.string(),
    simulatedEncumbranceStatus: z.string(),
    simulatedLitigationHistory: z.string(),
  })},
  output: {schema: LegalHealthReportOutputSchema},
  prompt: `You are an expert legal due diligence AI for Indian real estate. Your task is to generate a Legal Health Report for a given property based on provided legal check statuses.

Analyze the following information and provide a comprehensive legal health report, including a risk score (Low, Medium, High), a summary, and detailed statuses for RERA, encumbrance, and litigation.

Property Name: {{{propertyName}}}
Property Address: {{{propertyAddress}}}

--- Legal Check Results (Simulated) ---

RERA Status:
{{{simulatedReraStatus}}}

Encumbrance Status:
{{{simulatedEncumbranceStatus}}}

Litigation History:
{{{simulatedLitigationHistory}}}

--- End of Legal Check Results ---

Based on the above, generate a structured Legal Health Report. If there are any issues in RERA, encumbrance, or litigation, the risk score should be Medium or High. A clean report should result in a Low risk score. For the pdfReportLink, always provide a placeholder URL like "https://example.com/legal-report-{{propertyName}}-{{propertyAddress}}.pdf".`,
});

const generateLegalHealthReportFlow = ai.defineFlow(
  {
    name: 'generateLegalHealthReportFlow',
    inputSchema: LegalHealthReportInputSchema,
    outputSchema: LegalHealthReportOutputSchema,
  },
  async (input) => {
    // Simulate results from external legal checks based on input keywords
    let simulatedReraStatus: typeof LegalHealthReportOutputSchema._type.reraStatus;
    let simulatedEncumbranceStatus: typeof LegalHealthReportOutputSchema._type.encumbranceStatus;
    let simulatedLitigationHistory: typeof LegalHealthReportOutputSchema._type.litigationHistory;

    const lowerCasePropertyName = input.propertyName.toLowerCase();
    const lowerCasePropertyAddress = input.propertyAddress.toLowerCase();

    if (lowerCasePropertyName.includes('disputed') || lowerCasePropertyAddress.includes('litigation') || lowerCasePropertyName.includes('risky')) {
      simulatedReraStatus = {
        isRegistered: true,
        status: 'Complaints Filed',
        complaintsCount: 5,
        delayedPossession: true,
      };
      simulatedEncumbranceStatus = {
        hasEncumbrance: true,
        details: 'Property has an ongoing legal dispute regarding boundary and access rights. A bank loan is also outstanding.',
      };
      simulatedLitigationHistory = {
        hasLitigation: true,
        casesCount: 2,
        ncltFilings: false,
        details: 'Builder involved in a dispute with a contractor. Property subject to a civil suit for land ownership.',
      };
    } else if (lowerCasePropertyName.includes('under review') || lowerCasePropertyAddress.includes('development') || lowerCasePropertyName.includes('new project')) {
      simulatedReraStatus = {
        isRegistered: false,
        status: 'Under Review',
        complaintsCount: 0,
        delayedPossession: false,
      };
      simulatedEncumbranceStatus = {
        hasEncumbrance: true,
        details: 'Project financing loan outstanding with XYZ Bank. No other claims.',
      };
      simulatedLitigationHistory = {
        hasLitigation: false,
        casesCount: 0,
        ncltFilings: false,
        details: 'None',
      };
    } else {
      simulatedReraStatus = {
        isRegistered: true,
        status: 'Registered',
        complaintsCount: 0,
        delayedPossession: false,
      };
      simulatedEncumbranceStatus = {
        hasEncumbrance: false,
        details: 'None',
      };
      simulatedLitigationHistory = {
        hasLitigation: false,
        casesCount: 0,
        ncltFilings: false,
        details: 'None',
      };
    }

    const promptInput = {
      propertyName: input.propertyName,
      propertyAddress: input.propertyAddress,
      simulatedReraStatus: JSON.stringify(simulatedReraStatus),
      simulatedEncumbranceStatus: JSON.stringify(simulatedEncumbranceStatus),
      simulatedLitigationHistory: JSON.stringify(simulatedLitigationHistory),
    };

    const {output} = await legalHealthReportPrompt(promptInput);
    return output!;
  }
);

export async function generateLegalHealthReport(input: LegalHealthReportInput): Promise<LegalHealthReportOutput> {
  return generateLegalHealthReportFlow(input);
}
