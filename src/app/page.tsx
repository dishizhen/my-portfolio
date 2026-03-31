"use client";

import React from "react";
import Hero from "@/components/Hero";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <main className="page-transition">
      <Hero />
      <Projects />
    </main>
  );
}
