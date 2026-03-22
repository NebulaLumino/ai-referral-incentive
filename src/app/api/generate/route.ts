import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { productService, targetCustomer, referralIncentive, budgetTier, programGoal } = await req.json();

    const prompt = `You are an expert referral marketing strategist. Generate a referral incentive program design based on:

- Product/Service: ${productService}
- Target Customer Profile: ${targetCustomer}
- Referral Incentive Budget: ${budgetTier}
- Program Goal: ${programGoal}

Create a complete referral incentive program including:
1. Program Overview & Strategy
2. Incentive Structure Design
   - Reward for Referrer (what they get)
   - Reward for Referred Friend (what they get)
   - Suggested incentive amounts
3. Program Mechanics
   - How to qualify a referral
   - How to track and attribute referrals
   - Pacing and caps (prevent abuse)
4. Messaging & Copy
   - Referral invitation email template
   - Shareable referral link copy
   - Thank-you/confirmation messages
5. Channel Strategy (where to promote the referral program)
6. Program Metrics & KPIs
7. Compliance Considerations

Format as a well-structured markdown document with specific copy and mechanics.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert referral marketing strategist. Design effective, incentive-optimized referral programs.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 2500,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating referral incentive program:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate program" },
      { status: 500 }
    );
  }
}
