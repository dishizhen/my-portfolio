// 项目卡片组件
import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

interface ProjectCardProps {
  name: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  name,
  description,
  image,
  tags,
  link,
  github,
}) => {
  return (
    <div className="group bg-zinc-900 rounded-xl overflow-hidden hover:bg-zinc-800/50 transition-all duration-300 hover:shadow-lg hover:shadow-zinc-900/20">
      {/* 项目图片 */}
      <div className="relative overflow-hidden h-48">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10" />
        <div
          className="w-full h-full bg-zinc-800"
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>

      {/* 项目内容 */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-zinc-200 transition-colors">
          {name}
        </h3>
        <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
          {description}
        </p>

        {/* 技术栈标签 */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs text-zinc-300 bg-zinc-700/50 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-3">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
          >
            <FaExternalLinkAlt size={16} />
            查看详情
          </a>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
          >
            <FaGithub size={16} />
            源码
          </a>
        </div>
      </div>
    </div>
  );
};
