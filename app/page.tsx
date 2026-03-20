"use client";
import { Navbar } from "@/components/navbar";
import { WhatWeDo } from "@/components/sections/what-we-do";
import { Services } from "@/components/sections/services";
import { Products } from "@/components/sections/products";
import { Partners } from "@/components/sections/partners";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";
import { LanguageProvider } from "@/contexts/language-context";
import { Hero } from "@/components/sections/hero/hero";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background text-foreground">
<Navbar />
        <main>
          <Hero />
          <Services />
          {/* <WhatWeDo /> */}
          <Partners />
          <Products />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
