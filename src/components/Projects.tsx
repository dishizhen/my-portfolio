"use client";

import React from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const Projects: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* 项目标题区域 */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-light text-white mb-4">
          项目展示
        </h2>
        <p className="text-zinc-500 text-lg max-w-2xl mx-auto">
          以下是我在开发过程中的一些项目和经验总结
        </p>
      </div>

      {/* 项目网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
};
