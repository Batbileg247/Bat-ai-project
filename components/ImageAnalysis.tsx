"use client";
import { useState, useCallback } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/ImageUploader";
import { analyzeImage, hfError } from "@/lib/hf";

export function ImageAnalysis() {
  const [blob, setBlob] = useState<Blob | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onFile = useCallback((file: Blob) => {
    setBlob(file);
    setPreview(URL.createObjectURL(file));
    setResult("");
    setError("");
  }, []);

  const onClear = () => {
    setBlob(null);
    setPreview(null);
    setResult("");
    setError("");
  };

  const run = async () => {
    if (!blob) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      setResult(await analyzeImage(blob));
    } catch (e) {
      setError(hfError(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <ImageUploader onFile={onFile} preview={preview} onClear={onClear} />

      {blob && (
        <Button onClick={run} disabled={loading} className="w-full">
          {loading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Analyzing…</> : "Analyze image"}
        </Button>
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}

      {result && (
        <div className="rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed whitespace-pre-wrap">
          {result}
        </div>
      )}
    </div>
  );
}