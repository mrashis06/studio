"use client";

import { Rocket } from "lucide-react";
import { optimizeCode, type OptimizeCodeInput, type OptimizeCodeOutput } from "@/ai/flows/code-optimizer";
import { FeaturePanel } from "../shared/FeaturePanel";
import { ResponseDisplay } from "../shared/ResponseDisplay";
import type { Language } from "../CoderDost";

const sampleCode = `function findDuplicates(array) {
  const duplicates = [];
  for (let i = 0; i < array.length; i++) {
    for (let j = i + 1; j < array.length; j++) {
      if (array[i] === array[j]) {
        duplicates.push(array[i]);
      }
    }
  }
  return duplicates;
}`;

interface CodeOptimizerProps {
    language: Language;
}

export default function CodeOptimizer({ language }: CodeOptimizerProps) {
  const codeLanguage = "javascript"; 

  return (
    <FeaturePanel<OptimizeCodeInput, OptimizeCodeOutput>
      title="Optimize Code"
      description="Improve your code's time complexity and get an explanation of the optimization."
      icon={<Rocket className="h-6 w-6 text-primary" />}
      placeHolder="Paste your code to optimize here (e.g., a function with O(n²) complexity)..."
      actionTitle="Optimize Code"
      apiFunction={optimizeCode}
      inputTransformer={(code) => ({ code, codeLanguage, language })}
      getSampleCode={() => sampleCode}
      renderOutput={(output) => (
        <ResponseDisplay
          title="Optimization Result"
          explanation={`New Time Complexity: ${output.newComplexity}\n\n${output.explanation}`}
          code={output.optimizedCode}
          codeLanguage={codeLanguage}
        />
      )}
    />
  );
}
