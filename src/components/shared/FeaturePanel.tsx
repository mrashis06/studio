"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { LoadingSpinner } from "./LoadingSpinner";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface FeaturePanelProps<T, U> {
  title: string;
  description: string;
  icon: ReactNode;
  placeHolder: string;
  actionTitle: string;
  apiFunction: (input: T) => Promise<U>;
  inputTransformer: (code: string) => T;
  renderOutput: (output: U) => ReactNode;
  getSampleCode: () => string;
}

export function FeaturePanel<T, U>({
  title,
  description,
  icon,
  placeHolder,
  actionTitle,
  apiFunction,
  inputTransformer,
  renderOutput,
  getSampleCode,
}: FeaturePanelProps<T, U>) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<U | null>(null);
  const [showResponse, setShowResponse] = useState(false);

  const handleSubmit = async () => {
    if (!code) {
      setError("Please enter some code to get started.");
      return;
    }
    setLoading(true);
    setError(null);
    setOutput(null);
    setShowResponse(false);

    try {
      const input = inputTransformer(code);
      const result = await apiFunction(input);
      setOutput(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please try again.");
    } finally {
      setLoading(false);
      setShowResponse(true);
    }
  };
  
  const handleUseSample = () => {
    setCode(getSampleCode());
    setError(null);
    setOutput(null);
    setShowResponse(false);
  };

  return (
    <Card className="w-full shadow-lg border-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl md:text-2xl">
          {icon}
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid w-full gap-4">
          <Textarea
            placeholder={placeHolder}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="min-h-[250px] font-code text-sm bg-background focus:bg-card transition-colors"
            rows={12}
          />
          <div className="flex flex-col sm:flex-row gap-2 justify-start">
            <Button onClick={handleSubmit} disabled={loading} className="w-full sm:w-auto">
              {loading && <LoadingSpinner className="mr-2" />}
              {actionTitle}
            </Button>
            <Button onClick={handleUseSample} variant="outline" disabled={loading} className="w-full sm:w-auto">
                Use Sample Code
            </Button>
          </div>
          
          <div className={cn("transition-opacity duration-500", showResponse ? "opacity-100" : "opacity-0 h-0 overflow-hidden")}>
             {error && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {output && renderOutput(output)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
