import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
export async function POST(req: NextRequest) {
  try {
    const { pantry, meals } = await req.json();
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
    const prompt = `Analyze the following current pantry items and planned meals to generate a smart grocery shopping list:\n\nCurrent Pantry:\n${pantry || "(empty)"}\n\nPlanned Meals:\n${meals || "(none specified)"}\n\nTasks:\n1. Cross-reference pantry items with meal requirements to identify exactly what is missing\n2. Generate a grocery list organized by store section (Produce, Meat/Seafood, Dairy, Pantry/Staples, Frozen, Bakery, Condiments/Spices)\n3. Group items efficiently to minimize shopping trips and reduce waste\n4. Suggest quantities based on meal frequency\n5. Flag any items that could substitute for missing pantry staples\n\nFormat with markdown headers and checkbox lists by section.`;
    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 1200, temperature: 0.5 });
    return NextResponse.json({ output: completion.choices[0]?.message?.content || "No list generated." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
