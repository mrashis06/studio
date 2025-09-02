import CoderDost from "@/components/CoderDost";
import { CodeXml } from "lucide-react";
import Link from "next/link";

export default function AssistantPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="mr-4 flex items-center">
            <CodeXml className="h-6 w-6 mr-2 text-gradient" />
            <span className="font-bold">Coder Dost</span>
          </Link>
        </div>
      </header>
      <main className="flex-grow">
        <CoderDost />
      </main>
    </div>
  );
}
