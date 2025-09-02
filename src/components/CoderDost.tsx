"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import CodeExplanation from "@/components/features/CodeExplanation";
import ErrorDebugger from "@/components/features/ErrorDebugger";
import CodeOptimizer from "@/components/features/CodeOptimizer";
import { Lightbulb, Bug, Rocket } from "lucide-react";

export default function CoderDost() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <Tabs defaultValue="explain" className="w-full">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-6 h-auto">
            <TabsTrigger value="explain" className="py-2">
              <Lightbulb className="mr-2 h-4 w-4" />
              Explain Code
            </TabsTrigger>
            <TabsTrigger value="debug" className="py-2">
              <Bug className="mr-2 h-4 w-4" />
              Debug Error
            </TabsTrigger>
            <TabsTrigger value="optimize" className="py-2">
              <Rocket className="mr-2 h-4 w-4" />
              Optimize Code
            </TabsTrigger>
          </TabsList>
          <TabsContent value="explain">
            <CodeExplanation />
          </TabsContent>
          <TabsContent value="debug">
            <ErrorDebugger />
          </TabsContent>
          <TabsContent value="optimize">
            <CodeOptimizer />
          </TabsContent>
        </Tabs>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        Powered by Firebase & Gemini.
      </footer>
    </div>
  );
}
