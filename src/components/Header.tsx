import { CodeXml } from "lucide-react";
import type { FC } from "react";

const Header: FC = () => {
  return (
    <header className="py-4 border-b bg-card">
      <div className="container mx-auto flex items-center gap-3">
        <CodeXml className="h-8 w-8 text-primary" />
        <div>
            <h1 className="text-2xl font-bold text-foreground">Coder Dost</h1>
            <p className="text-sm text-muted-foreground">The Ultimate Coder's Assistant</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
