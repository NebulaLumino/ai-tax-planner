import { NextRequest, NextResponse } from 'next/server';

function getApiKey() {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error('OPENAI_API_KEY is not set');
  return key;
}

export async function POST(req: NextRequest) {
  try {
    const { filingStatus, income, deductions, expenses, retirement, hsa } = await req.json();

    const prompt = `You are an expert tax planning advisor. Based on the following information, generate a comprehensive tax optimization plan:

- Filing Status: ${filingStatus}
- Annual Income: $${income || '0'}
- Current Deductions: $${deductions || '0'}
- Business Expenses: $${expenses || '0'}
- Retirement Contributions: $${retirement || '0'}
- HSA Contributions: $${hsa || '0'}

Generate a detailed tax plan in markdown format covering:
1. **Income Tax Bracket Analysis** — Estimate which federal tax brackets apply
2. **Standard vs. Itemized Deduction Recommendation** — Which is better for their situation
3. **Top Deductions to Claim** — Specific deductions they may be missing
4. **Retirement & HSA Optimization** — Max contribution strategies
5. **Tax Credits to Explore** — Credits they likely qualify for
6. **Estimated Tax Savings** — Ballpark savings from recommended strategies
7. **Quarterly Estimated Payments** — If self-employed, guidance on quarterly payments
8. **Action Items** — Prioritized checklist for tax filing

Be specific with dollar amounts where possible. Keep it practical and actionable.`;

    const apiKey = getApiKey();
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'API request failed');
    return NextResponse.json({ result: data.choices[0].message.content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
