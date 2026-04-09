const ROUTER = "https://router.huggingface.co/v1";
const token = () => process.env.NEXT_PUBLIC_HUGGINGFACE_API_KEY ?? "";

const CHAT_MODEL = "moonshotai/Kimi-K2.5:together";
const VISION_MODEL = "Qwen/Qwen3-VL-8B-Instruct:together";

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res((r.result as string).split(",")[1]);
    r.onerror = () => rej(new Error("Read failed"));
    r.readAsDataURL(blob);
  });
}

export function hfError(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e);
  if (msg.includes("loading") || msg.includes("currently loading"))
    return "⏳ Model warming up — wait 20 s and retry.";
  return "❌ " + msg;
}

async function completion(
  model: string,
  messages: object[],
  maxTokens = 512,
): Promise<string> {
  const res = await fetch(`${ROUTER}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, messages, max_tokens: maxTokens }),
  });
  if (!res.ok) throw new Error(await res.text());
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() ?? "No response.";
}

export async function analyzeImage(blob: Blob): Promise<string> {
  const b64 = await blobToBase64(blob);
  const mimeType = blob.type || "image/jpeg";
  return completion(VISION_MODEL, [
    {
      role: "user",
      content: [
        {
          type: "image_url",
          image_url: { url: `data:${mimeType};base64,${b64}` },
        },
        { type: "text", text: "Describe this image in detail." },
      ],
    },
  ]);
}

export async function recognizeIngredients(blob: Blob): Promise<string> {
  const b64 = await blobToBase64(blob);
  const mimeType = blob.type || "image/jpeg";
  return completion(
    VISION_MODEL,
    [
      {
        role: "user",
        content: [
          {
            type: "image_url",
            image_url: { url: `data:${mimeType};base64,${b64}` },
          },
          {
            type: "text",
            text: `Answer each question about the food in this image:
1. What food/dish is shown?
2. What are the main ingredients?
3. What vegetables are visible?
4. What protein is present?
Format as a short bullet list.`,
          },
        ],
      },
    ],
    256,
  );
}

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export async function chatWithAI(messages: Message[]): Promise<string> {
  return completion(CHAT_MODEL, [
    {
      role: "system",
      content:
        "You are a friendly culinary AI. Help with recipes, food, and cooking tips. Be warm and concise.",
    },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ]);
}
