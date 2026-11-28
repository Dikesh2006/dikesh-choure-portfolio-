"use client";

import React, { useState, useCallback } from "react";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Journey } from "@/components/Journey";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { GitHubSection } from "@/components/GitHubSection";
import { LinkedInSection } from "@/components/LinkedInSection";
import { Education } from "@/components/Education";
import { Achievements } from "@/components/Achievements";
import { Learning } from "@/components/Learning";
import { ResumeSection } from "@/components/ResumeSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar />
      <main id="main-content">
        <Hero ready={introDone} />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <GitHubSection />
        <LinkedInSection />
        <Education />
        <Achievements />
        <Learning />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
