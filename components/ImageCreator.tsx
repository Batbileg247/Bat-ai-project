"use client";
import { useState } from "react";
import { Loader2, Download } from "lucide-react";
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
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setImage(data.image);
    } catch (e) {
      setError("❌ " + (e instanceof Error ? e.message : String(e)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Textarea
        placeholder="Describe the image you want to create…"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={3}
        className="resize-none"
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) run();
        }}
      />

      <Button
        onClick={run}
        disabled={loading || !prompt.trim()}
        className="w-full"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Generating…
          </>
        ) : (
          "Generate image"
        )}
      </Button>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {image && (
        <div className="space-y-2">
          <div className="rounded-xl overflow-hidden border">
            <img src={image} alt="Generated" className="w-full" />
          </div>
          <a href={image} download="generated.png">
            <Button variant="outline" className="w-full gap-2">
              <Download className="h-4 w-4" /> Download
            </Button>
          </a>
        </div>
      )}
    </div>
  );
}
