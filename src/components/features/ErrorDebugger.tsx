"use client";

import { Bug } from "lucide-react";
import { debugCode, type DebugCodeInput, type DebugCodeOutput } from "@/ai/flows/error-debugger";
import { FeaturePanel } from "../shared/FeaturePanel";
import { ResponseDisplay } from "../shared/ResponseDisplay";
import type { Language } from "../CoderDost";

const sampleCode = `function findMax(numbers) {
  let max = numbers[0];
  for (let i = 0; i > numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
  return max;
}`;

interface ErrorDebuggerProps {
    language: Language;
}

export default function ErrorDebugger({ language }: ErrorDebuggerProps) {
  return (
    <FeaturePanel<DebugCodeInput, DebugCodeOutput>
      title="Debug Error"
      description="Find and fix errors in your code, with a clear explanation of the issue."
      icon={<Bug className="h-6 w-6 text-primary" />}
      placeHolder="Paste your code with errors here..."
      actionTitle="Debug Code"
      apiFunction={debugCode}
      inputTransformer={(code) => ({ code, language })}
      getSampleCode={() => sampleCode}
      renderOutput={(output) => (
        <ResponseDisplay
          title="Debugging Result"
          explanation={output.explanation}
          code={output.correctedCode}
          codeLanguage="javascript"
          errorLine={output.errorLine}
        />
      )}
    />
  );
}
