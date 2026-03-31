"use client";

import React from "react";
import { FaEnvelope, FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" />

      {/* 装饰性光晕效果 */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />

      {/* 内容容器 */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* 头像 */}
        <div className="mb-10 group">
          <div className="relative w-40 h-40 mx-auto">
            {/* 头像光环效果 */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-full blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

            {/* 头像图片 */}
            <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-zinc-800/50 shadow-2xl">
              <Image
                src="/avatar.jpg"
                alt="个人头像"
                width={160}
                height={160}
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* 标题 */}
        <div className="mb-6">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400 mb-4 tracking-tight">
            张三
          </h1>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-light text-zinc-400">
            全栈开发工程师
          </h2>
        </div>

        {/* 简介 */}
        <p className="text-base sm:text-lg text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          专注于构建高性能、可扩展的企业级应用。
          <br />
          热衷于探索前沿技术，将创意转化为现实。
        </p>

        {/* 操作按钮 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            className="flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-medium hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-indigo-500/25"
          >
            <FaEnvelope size={18} />
            联系我
          </button>
          <button
            className="flex items-center justify-center gap-2 px-8 py-3 bg-zinc-800/50 backdrop-blur-sm text-white rounded-full font-medium border border-zinc-700/50 hover:bg-zinc-700/50 transition-all duration-300 hover:scale-105"
          >
            <FaExternalLinkAlt size={18} />
            了解更多
          </button>
        </div>

        {/* 页面导航链接 */}
        <div className="flex flex-wrap gap-6 justify-center text-sm text-zinc-500">
          <a
            href="/about"
            className="px-4 py-2 rounded-full border border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-800/30 transition-all duration-300"
          >
            关于我
          </a>
          <a
            href="/projects"
            className="px-4 py-2 rounded-full border border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-800/30 transition-all duration-300"
          >
            项目展示
          </a>
          <a
            href="/contact"
            className="px-4 py-2 rounded-full border border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-800/30 transition-all duration-300"
          >
            联系方式
          </a>
        </div>
      </div>
    </section>
  );
}
