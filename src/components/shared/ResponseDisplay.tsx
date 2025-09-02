import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface ResponseDisplayProps {
  title: string;
  explanation?: string;
  code?: string;
  codeLanguage?: string;
}

export function ResponseDisplay({ title, explanation, code, codeLanguage }: ResponseDisplayProps) {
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
                {code}
              </code>
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
