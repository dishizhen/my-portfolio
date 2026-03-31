// 技能标签组件
import React from "react";

interface SkillTagProps {
  skill: string;
}

export const SkillTag: React.FC<SkillTagProps> = ({ skill }) => {
  return (
    <span className="px-3 py-1 text-sm text-zinc-300 bg-zinc-800/50 rounded-full hover:bg-zinc-700/50 transition-colors">
      {skill}
    </span>
  );
};
