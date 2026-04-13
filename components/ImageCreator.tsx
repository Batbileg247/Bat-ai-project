"use client";

import { useState } from "react";
import { Loader2, Download, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function ImageCreator() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const run = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setImage(null);

    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate");

      setImage(data.image);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4 border rounded-xl shadow-md bg-white">
      <Textarea
        placeholder="Describe your image..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="min-h-[100px]"
      />
      <Button
        onClick={run}
        disabled={loading || !prompt.trim()}
        className="w-full"
      >
        {loading ? (
          <Loader2 className="mr-2 animate-spin" />
        ) : (
          <ImageIcon className="mr-2" />
        )}
        {loading ? "Generating Art..." : "Generate Image"}
      </Button>

      {error && (
        <div className="p-3 bg-red-50 text-red-600 rounded-md border border-red-200 text-xs">
          {error}
        </div>
      )}

      {image && (
        <div className="pt-4 space-y-3 animate-in fade-in zoom-in duration-300">
          <img
            src={image}
            alt="AI Result"
            className="rounded-lg w-full border"
          />
          <Button variant="outline" className="w-full" asChild>
            <a href={image} download="ai-image.png">
              <Download className="mr-2 h-4 w-4" /> Save Image
            </a>
          </Button>
        </div>
      )}
    </div>
  );
}
