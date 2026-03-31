"use client";

import React from "react";
import { personalInfo } from "@/data/info";
import { skills as skillsData } from "@/data/skills";
import { SkillTag } from "@/components/SkillTag";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 page-transition">
      {/* 内容容器 */}
      <div className="max-w-4xl mx-auto px-4 py-20">
        {/* 个人介绍 */}
        <section className="mb-20">
          <h1 className="text-3xl sm:text-4xl font-light text-white mb-6">
            关于我
          </h1>
          <div className="space-y-4 text-zinc-400 leading-relaxed text-lg">
            <p>{personalInfo.bio}</p>
            <p>
              热衷于探索技术前沿，持续学习新技术，致力于通过代码创造价值。
            </p>
          </div>
        </section>

        {/* 技能标签 */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-light text-white mb-8">
            技术栈
          </h2>
          <div className="flex flex-wrap gap-3">
            {skillsData.map((skill) => (
              <SkillTag key={skill} skill={skill} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
