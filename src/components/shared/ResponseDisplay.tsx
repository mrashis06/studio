import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface ResponseDisplayProps {
  title: string;
  explanation?: string;
  code?: string;
  codeLanguage?: string;
  errorLine?: number;
}

export function ResponseDisplay({ title, explanation, code, codeLanguage, errorLine }: ResponseDisplayProps) {
  const codeLines = code?.split('\n');

  return (
    <Card className="bg-card/50 mt-4">
      <CardHeader>
        <CardTitle className="text-lg md:text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {explanation && (
          <div>
            <h3 className="font-semibold mb-2 text-primary">Explanation</h3>
            <div className="text-sm whitespace-pre-wrap leading-relaxed">{explanation}</div>
          </div>
        )}
        {explanation && code && <Separator />}
        {code && (
          <div>
            <h3 className="font-semibold mb-2 text-primary">Code</h3>
            <pre className="bg-background p-4 rounded-md overflow-x-auto border">
              <code className={`language-${codeLanguage || 'plaintext'} font-code text-sm`}>
                {codeLines?.map((line, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex",
                      (index + 1) === errorLine ? "bg-red-500/20 rounded-sm" : ""
                    )}
                  >
                    <span className="text-right pr-4 text-muted-foreground select-none w-10">{index + 1}</span>
                    <span>{line}</span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
