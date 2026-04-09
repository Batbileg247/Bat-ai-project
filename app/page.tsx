"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScanSearch, Salad, Sparkles } from "lucide-react";
import { ImageAnalysis } from "@/components/ImageAnalysis";
import { IngredientRecognition } from "@/components/IngredientRecognition";
import { ImageCreator } from "@/components/ImageCreator";
import { ChatAssistant } from "@/components/ChatAssistant";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b px-6 py-3">
        <span className="font-semibold text-sm tracking-tight">BatAI Tools</span>
      </header>

      {/* Content */}
      <div className="max-w-xl mx-auto px-4 py-6">
        <Tabs defaultValue="analysis">
          <TabsList className="w-full mb-6">
            <TabsTrigger value="analysis" className="flex-1 gap-1.5">
              <ScanSearch className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Image analysis</span>
              <span className="sm:hidden">Analysis</span>
            </TabsTrigger>
            <TabsTrigger value="ingredients" className="flex-1 gap-1.5">
              <Salad className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Ingredients</span>
              <span className="sm:hidden">Ingr.</span>
            </TabsTrigger>
            <TabsTrigger value="creator" className="flex-1 gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Image creator</span>
              <span className="sm:hidden">Creator</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analysis">
            <ImageAnalysis />
          </TabsContent>
          <TabsContent value="ingredients">
            <IngredientRecognition />
          </TabsContent>
          <TabsContent value="creator">
            <ImageCreator />
          </TabsContent>
        </Tabs>
      </div>

      <ChatAssistant />
    </main>
  );
}
