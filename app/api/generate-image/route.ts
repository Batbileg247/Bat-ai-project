import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    // 1. Use Groq to optimize the prompt (Optional but makes images look amazing)
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are an image prompt engineer. Expand the user's request into a detailed, high-quality descriptive prompt for an AI image generator. Respond ONLY with the expanded prompt text.",
        },
        { role: "user", content: prompt },
      ],
      model: "llama-3.3-70b-versatile",
    });

    const optimizedPrompt =
      chatCompletion.choices[0]?.message?.content || prompt;
    console.log("Groq Optimized Prompt:", optimizedPrompt);

    // 2. Generate the image using Pollinations (Free, no-key required)
    const width = 1024;
    const height = 1024;
    const seed = Math.floor(Math.random() * 100000);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(optimizedPrompt)}?width=${width}&height=${height}&seed=${seed}&nologo=true`;

    // 3. Convert to base64 so your existing frontend works perfectly
    const imageResponse = await fetch(imageUrl);
    const arrayBuffer = await imageResponse.arrayBuffer();
    const base64Image = Buffer.from(arrayBuffer).toString("base64");

    return NextResponse.json({
      image: `data:image/png;base64,${base64Image}`,
      refinedPrompt: optimizedPrompt,
    });
  } catch (error: any) {
    console.error("Combined Error:", error);
    return NextResponse.json(
      { error: "Failed to generate image with Groq + Pollinations" },
      { status: 500 },
    );
  }
}
