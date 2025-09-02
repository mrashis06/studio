"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import CodeExplanation from "@/components/features/CodeExplanation";
import ErrorDebugger from "@/components/features/ErrorDebugger";
import CodeOptimizer from "@/components/features/CodeOptimizer";
import { Lightbulb, Bug, Rocket, Languages } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type Language = "English" | "Hindi" | "Bengali";

export default function CoderDost() {
  const [language, setLanguage] = useState<Language>("English");

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 text-foreground">
          The Ultimate Coder's Assistant
        </h2>
        <p className="text-center text-muted-foreground mb-8">
          Explain, Debug, and Optimize your code in your language, your style.
        </p>
        <div className="flex justify-end mb-4">
            <div className="flex items-center gap-2">
                <Languages className="h-5 w-5 text-muted-foreground" />
                <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Hindi">Hindi</SelectItem>
                        <SelectItem value="Bengali">Bengali</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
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
            <CodeExplanation language={language} />
          </TabsContent>
          <TabsContent value="debug">
            <ErrorDebugger language={language} />
          </TabsContent>
          <TabsContent value="optimize">
            <CodeOptimizer language={language} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
