// 社交链接组件
import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { BsEnvelope } from "react-icons/bs";

interface SocialLinkProps {
  type: "email" | "github" | "linkedin" | "twitter";
  href: string;
}

const iconMap = {
  email: BsEnvelope,
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaTwitter,
};

export const SocialLink: React.FC<SocialLinkProps> = ({ type, href }) => {
  const Icon = iconMap[type];
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-800/50 text-zinc-300 hover:bg-zinc-700/50 hover:text-white transition-all duration-300"
      aria-label={type}
    >
      <Icon size={20} />
    </a>
  );
};
