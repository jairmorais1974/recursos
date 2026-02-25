'use server';
/**
 * @fileOverview An AI agent that analyzes financial data related to resource management.
 *
 * - financialPerformanceInsights - A function that provides narrative summaries of financial performance.
 * - FinancialPerformanceInsightsInput - The input type for the financialPerformanceInsights function.
 * - FinancialPerformanceInsightsOutput - The return type for the financialPerformanceInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FinancialPerformanceInsightsInputSchema = z.object({
  resourceSourceDescription: z.string().describe('A brief description of the financial resource source (e.g., "Convênio XYZ", "Fundo a Fundo ABC").'),
  resourceAllocated: z.number().positive().describe('The total amount of financial resources initially allocated from the source.'),
  estimatedValue: z.number().positive().describe('The estimated market value or quoted value for the items intended to be purchased.'),
  homologatedValue: z.number().positive().describe('The final homologated value of items purchased after the bidding process.'),
  unpurchasedItemsValue: z.number().min(0).describe('The monetary value of items that were planned but ultimately not purchased or homologated.'),
  savingsFromBidding: z.number().min(0).describe('The amount saved during the bidding and homologation process compared to the estimated value.'),
  remainingBalance: z.number().min(0).describe('The remaining financial balance from the resource source after all expenditures and adjustments.'),
  processDetails: z.string().optional().describe('Optional: A detailed narrative about the procurement processes, including bidding outcomes, number of contracts, and any unhomologated items.'),
});
export type FinancialPerformanceInsightsInput = z.infer<typeof FinancialPerformanceInsightsInputSchema>;

const FinancialPerformanceInsightsOutputSchema = z.object({
  narrativeSummary: z.string().describe('A comprehensive narrative summary of the financial performance, highlighting key insights like significant savings, unpurchased items, and reasons for remaining balances.'),
});
export type FinancialPerformanceInsightsOutput = z.infer<typeof FinancialPerformanceInsightsOutputSchema>;

export async function financialPerformanceInsights(input: FinancialPerformanceInsightsInput): Promise<FinancialPerformanceInsightsOutput> {
  return financialPerformanceInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'financialPerformanceInsightsPrompt',
  input: {schema: FinancialPerformanceInsightsInputSchema},
  output: {schema: FinancialPerformanceInsightsOutputSchema},
  prompt: `You are an expert financial analyst. Your task is to analyze the provided financial data for a resource source and generate a concise narrative summary.

Focus on the following key aspects:
1.  **Overall Financial Status**: Briefly describe the financial situation for the resource source.
2.  **Savings Analysis**: Highlight the 'savingsFromBidding' and explain its significance.
3.  **Unpurchased Items**: Mention the 'unpurchasedItemsValue' and its impact on the overall expenditure and remaining balance.
4.  **Remaining Balance**: Explain the 'remainingBalance', considering the savings and unpurchased items, and suggest possible reasons for this balance.
5.  **Anomalies/Opportunities**: Point out any significant anomalies or opportunities (e.g., very high savings, large remaining balances, significant unpurchased items).

Use the following data:

Resource Source Description: {{{resourceSourceDescription}}}
Total Resources Allocated: R$ {{{resourceAllocated}}},
Estimated Value for Purchases: R$ {{{estimatedValue}}},
Homologated Value (Actual Expenditure): R$ {{{homologatedValue}}},
Value of Unpurchased Items: R$ {{{unpurchasedItemsValue}}},
Savings from Bidding Process: R$ {{{savingsFromBidding}}},
Remaining Balance from Source: R$ {{{remainingBalance}}},

{{#if processDetails}}
Additional Process Details: {{{processDetails}}}
{{/if}}

Provide a narrative summary that is insightful and actionable for a financial manager.`,
});

const financialPerformanceInsightsFlow = ai.defineFlow(
  {
    name: 'financialPerformanceInsightsFlow',
    inputSchema: FinancialPerformanceInsightsInputSchema,
    outputSchema: FinancialPerformanceInsightsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
