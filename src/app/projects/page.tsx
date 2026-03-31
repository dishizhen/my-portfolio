"use client";

import React from "react";
import { Projects } from "@/components/Projects";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 page-transition">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <Projects />
      </div>
    </main>
  );
}
