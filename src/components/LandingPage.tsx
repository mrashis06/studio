"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeXml, Cpu, Languages, Zap, Linkedin, Github } from "lucide-react";
import Image from "next/image";
import type { FC } from "react";

interface LandingPageProps {
  onGetStartedClick: () => void;
}

const LandingPage: FC<LandingPageProps> = ({ onGetStartedClick }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <CodeXml className="h-6 w-6 mr-2 text-gradient" />
            <span className="font-bold">Coder Dost</span>
          </div>
          <p className="text-sm text-muted-foreground hidden md:block">
            Your AI Coding Buddy for Every Language
          </p>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative py-20 md:py-32">
           <div
            aria-hidden="true"
            className="absolute inset-0 top-0 -z-10 h-full w-full bg-background"
          >
            <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(109,40,217,0.2)] opacity-50 blur-[80px]"></div>
          </div>
          <div className="container text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4">
              Code <span className="text-gradient">Smarter</span>, Debug{" "}
              <span className="text-gradient">Faster</span>, Learn{" "}
              <span className="text-gradient">Better</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
              Explain, Debug, and Optimize your code in your language, your style.
            </p>
            <Button
              size="lg"
              onClick={onGetStartedClick}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold text-lg px-8 py-6 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
            >
              Get Started
            </Button>
            <div className="mt-16">
              <Image
                src="https://picsum.photos/1200/600"
                alt="AI assistant illustration"
                width={1200}
                height={600}
                className="rounded-xl shadow-2xl mx-auto"
                data-ai-hint="ai code"
              />
            </div>
          </div>
        </section>

        <section id="features" className="py-20 bg-secondary/20">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">
              Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon={<Languages className="h-8 w-8 text-purple-400" />}
                title="Multi-language Support"
                description="Understand code in English, Hindi, or Bengali. Your choice."
              />
              <FeatureCard
                icon={<Cpu className="h-8 w-8 text-blue-400" />}
                title="Explain, Debug & Optimize"
                description="From simple explanations to complex optimizations, we've got you covered."
              />
              <FeatureCard
                icon={<Zap className="h-8 w-8 text-pink-400" />}
                title="Real-world & Technical"
                description="Choose your style: easy-to-understand analogies or deep technical dives."
              />
              <FeatureCard
                icon={<CodeXml className="h-8 w-8 text-green-400" />}
                title="Fast & Accurate AI"
                description="Powered by the latest Gemini models for quick and reliable responses."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Coder Dost. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-foreground"><Linkedin className="h-5 w-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-foreground"><Github className="h-5 w-5" /></a>
          </div>
          <div className="flex gap-4 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground">About</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Contact</a>
            <a href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: FC<FeatureCardProps> = ({ icon, title, description }) => (
  <Card className="bg-card/50 border-border/50 text-center p-6 flex flex-col items-center">
    <div className="mb-4">{icon}</div>
    <CardTitle className="mb-2 text-xl font-semibold">{title}</CardTitle>
    <CardContent className="p-0">
      <p className="text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);


export default LandingPage;
