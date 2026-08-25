import { Injectable, ServiceUnavailableException } from '@nestjs/common';

export type TicketAnalysis = { category: string; priority: 'low' | 'medium' | 'high'; summary: string; suggestedReply: string };

@Injectable()
export class AiService {
  async analyze(ticket: { subject: string; customer: { name: string }; messages: { body: string; isInternal: boolean }[] }): Promise<TicketAnalysis> {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new ServiceUnavailableException('AI is not configured. Add GROQ_API_KEY to apps/api/.env, then restart the backend.');
    const conversation = ticket.messages.filter((message) => !message.isInternal).map((message) => message.body).join('\n').slice(0, 8000);
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL ?? 'openai/gpt-oss-20b',
        temperature: 0.2,
        max_tokens: 350,
        messages: [
          { role: 'system', content: 'You are a customer-support ticket triage assistant. Return only valid JSON with exactly: category, priority, summary, suggestedReply. category must be one of Billing, Orders, Shipping, Account, Product, Technical, General. priority must be low, medium, or high. Keep summary and suggestedReply concise, helpful, and professional. Never claim an action was completed unless the ticket confirms it.' },
          { role: 'user', content: `Customer: ${ticket.customer.name}\nSubject: ${ticket.subject}\nMessages:\n${conversation || '(no customer message)'}` }
        ]
      })
    });
    const result = await response.json() as { choices?: { message?: { content?: string } }[]; error?: { message?: string } };
    if (!response.ok) throw new ServiceUnavailableException(result.error?.message ?? 'The AI provider could not analyze this ticket.');
    const raw = result.choices?.[0]?.message?.content?.replace(/^```json\s*|\s*```$/g, '').trim();
    if (!raw) throw new ServiceUnavailableException('The AI provider returned an empty response. Try again.');
    try {
      const parsed = JSON.parse(raw) as Partial<TicketAnalysis>;
      const allowedCategories = ['Billing', 'Orders', 'Shipping', 'Account', 'Product', 'Technical', 'General'];
      return {
        category: allowedCategories.includes(parsed.category ?? '') ? parsed.category! : 'General',
        priority: ['low', 'medium', 'high'].includes(parsed.priority ?? '') ? parsed.priority as TicketAnalysis['priority'] : 'medium',
        summary: String(parsed.summary ?? 'AI analysis completed.').slice(0, 500),
        suggestedReply: String(parsed.suggestedReply ?? '').slice(0, 2000)
      };
    } catch { throw new ServiceUnavailableException('The AI provider returned an invalid response. Try again.'); }
  }
}
