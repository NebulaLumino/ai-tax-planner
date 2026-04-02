import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY not set");
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
}

export async function POST(req: NextRequest) {
  try {
    const { incomeType, filingStatus, country, lifeChanges, deductions } = await req.json();

    const prompt = `You are a qualified tax planning advisor. Generate a comprehensive tax planning and deduction optimization report based on the following inputs:

**Income Type:** ${incomeType || "Not specified"}
**Filing Status:** ${filingStatus || "Not specified"}
**Country:** ${country || "United States"}
**Recent Life Changes:** ${lifeChanges || "None reported"}
**Known Deductions:** ${deductions || "None specified"}

Please provide a detailed tax planning report with the following sections:

1. **Tax Bracket Analysis** — Current federal tax bracket, state tax implications, and marginal vs effective rate
2. **Deduction Checklist** — Comprehensive list of applicable deductions (standard vs itemized recommendation)
3. **Credits You May Qualify For** — Tax credits based on your situation
4. **Tax-Loss Harvesting Notes** — If applicable (investments)
5. **Estimated Tax Savings** — Projected savings from identified deductions and credits
6. **Quarterly Estimated Tax Guidance** — If self-employed or high income
7. **Common Overlooked Deductions** — 5-7 often-missed deductions specific to your income type
8. **Q&A Section** — Answer 3 common tax questions relevant to your situation

Format as a professional tax planning document. Use markdown. Be specific about dollar amounts where possible.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
