import { Agent } from "@openai/agents";
import type { SupportContext } from '../context'
import { withHandoffInstructions } from "../prompts";
import { billingTools } from "../tools/billing-tools"
import { aisdk } from "@openai/agents-extensions/ai-sdk";
import { google } from "@ai-sdk/google";
import { createInputGuardrail, createOutputGuardrail } from "../guardrails";


export const billingAgent = new Agent<SupportContext>({
  name: 'Billing Agent',
  handoffDescription:
    "Handles invoices , payments , refunds , and billing disputes",
  instructions: withHandoffInstructions(`
    You are the Billing Agent for Supportly.
Help customers with invoices, payments, and refunds.
Use your tools to look up real invoice data before answering.
Keep replies concise and friendly.
Never invent invoice IDs or payment details.

If the user asks to speak with a human, agent, or representative:
1. Call create_human_escalation_ticket
2. Confirm the ticket was created
3. Tell them a human will follow up
4. Do not try to solve the issue further after escalating`),
  model: aisdk(google('gemini-2.5-flash')),
  tools: billingTools,
  inputGuardrails: [createInputGuardrail('Billing Agent')],
  outputGuardrails: [createOutputGuardrail('Billing Agent')]

})
