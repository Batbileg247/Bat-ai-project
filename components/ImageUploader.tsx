"use client";
import { useRef, useState, useCallback } from "react";
import { Upload, X } from "lucide-react";

interface Props {
  onFile: (blob: Blob) => void;
  preview: string | null;
  onClear: () => void;
}

export function ImageUploader({ onFile, preview, onClear }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handle = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    onFile(file);
  }, [onFile]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handle(file);
  };

  if (preview) {
    return (
      <div className="relative rounded-xl overflow-hidden border">
        <img src={preview} alt="Preview" className="w-full max-h-64 object-cover" />
        <button
          onClick={onClear}
          className="absolute top-2 right-2 p-1 rounded-full bg-background/80 border hover:bg-muted transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      onClick={() => inputRef.current?.click()}
      className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed cursor-pointer py-10 transition-colors ${
        dragging ? "border-primary bg-muted" : "border-border hover:border-muted-foreground hover:bg-muted/50"
      }`}
    >
      <Upload className="h-8 w-8 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">Drop an image or click to upload</p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handle(e.target.files[0])}
      />
    </div>
  );
}