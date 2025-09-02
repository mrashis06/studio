"use client";

import { Lightbulb } from "lucide-react";
import { explainCodeInHindi, type ExplainCodeInHindiInput, type ExplainCodeInHindiOutput } from "@/ai/flows/code-explanation-hindi";
import { FeaturePanel } from "../shared/FeaturePanel";
import { ResponseDisplay } from "../shared/ResponseDisplay";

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

export default function CodeExplanation() {
  return (
    <FeaturePanel<ExplainCodeInHindiInput, ExplainCodeInHindiOutput>
      title="Explain Code"
      description="Get a line-by-line explanation of your code in simple Hindi with analogies."
      icon={<Lightbulb className="h-6 w-6 text-primary" />}
      placeHolder="Paste your code here (e.g., a DSA algorithm)..."
      actionTitle="Explain Code"
      apiFunction={explainCodeInHindi}
      inputTransformer={(code) => ({ code })}
      getSampleCode={() => sampleCode}
      renderOutput={(output) => (
        <ResponseDisplay
          title="Code Explanation (in Hindi)"
          explanation={output.explanation}
        />
      )}
    />
  );
}
