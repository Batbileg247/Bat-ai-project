import { HfInference } from "@huggingface/inference";
import { NextRequest, NextResponse } from "next/server";

// This pulls from .env.local on the server side only
const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 },
      );
    }

    // Using SDXL-Lightning for speed and reliability
    const response = (await hf.textToImage({
      model: "black-forest-labs/FLUX.1-schnell",
      inputs: prompt,
      options: { wait_for_model: true },
    })) as unknown as Blob;

    // Convert binary Blob to Base64 string
    const arrayBuffer = await response.arrayBuffer();
    const base64Image = Buffer.from(arrayBuffer).toString("base64");

    return NextResponse.json({
      image: `data:image/png;base64,${base64Image}`,
    });
  } catch (error: any) {
    console.error("Full Server Error:", error.message);

    // Friendly error mapping
    let message = error.message || "AI failed to respond";
    if (message.includes("401")) message = "Invalid Token. Check .env.local";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
