"use client";

import { Lightbulb } from "lucide-react";
import { explainCode, type ExplainCodeInput, type ExplainCodeOutput } from "@/ai/flows/code-explanation-hindi";
import { FeaturePanel } from "../shared/FeaturePanel";
import { ResponseDisplay } from "../shared/ResponseDisplay";
import type { Language } from "../CoderDost";

const sampleCode = `function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // swap arr[j] and arr[j+1]
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`;

interface CodeExplanationProps {
    language: Language;
}

export default function CodeExplanation({ language }: CodeExplanationProps) {
  return (
    <FeaturePanel<ExplainCodeInput, ExplainCodeOutput>
      title="Explain Code"
      description="Get a line-by-line explanation of your code in simple language with analogies."
      icon={<Lightbulb className="h-6 w-6 text-primary" />}
      placeHolder="Paste your code here (e.g., a DSA algorithm)..."
      actionTitle="Explain Code"
      apiFunction={explainCode}
      inputTransformer={(code) => ({ code, language })}
      getSampleCode={() => sampleCode}
      renderOutput={(output) => (
        <ResponseDisplay
          title="Code Explanation"
          explanation={output.explanation}
        />
      )}
    />
  );
}
