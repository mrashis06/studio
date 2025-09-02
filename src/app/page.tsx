"use client";

import CoderDost from "@/components/CoderDost";
import LandingPage from "@/components/LandingPage";
import { useRef } from "react";

export default function Home() {
  const coderDostRef = useRef<HTMLDivElement>(null);

  const handleScrollToCoderDost = () => {
    coderDostRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <LandingPage onGetStartedClick={handleScrollToCoderDost} />
      <div ref={coderDostRef} className="pt-20">
        <div className="light">
          <CoderDost />
        </div>
      </div>
    </main>
  );
}
