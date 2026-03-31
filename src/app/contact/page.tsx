"use client";

import React from "react";
import { contactInfo } from "@/data/contact";
import { SocialLink } from "@/components/SocialLink";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-zinc-950 page-transition">
      {/* 内容容器 */}
      <div className="max-w-4xl mx-auto px-4 py-20">
        {/* 页面标题 */}
        <h1 className="text-3xl sm:text-4xl font-light text-white mb-6">
          联系方式
        </h1>
        <p className="text-zinc-500 text-lg mb-12">
          如果有任何问题或合作意向，欢迎通过以下方式联系我
        </p>

        {/* 联系信息 */}
        <div className="space-y-12">
          {/* 地理位置 */}
          <section className="bg-zinc-900/50 rounded-2xl p-8 border border-zinc-800/50">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-zinc-800/50 flex-shrink-0">
                <span className="text-xl">📍</span>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  所在地
                </h3>
                <p className="text-zinc-400 text-lg">{contactInfo.location}</p>
              </div>
            </div>
          </section>

          {/* 邮箱 */}
          <section className="bg-zinc-900/50 rounded-2xl p-8 border border-zinc-800/50">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-zinc-800/50 flex-shrink-0">
                <span className="text-xl">✉️</span>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  邮箱
                </h3>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-zinc-400 text-lg hover:text-white transition-colors break-all"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </section>

          {/* 社交链接 */}
          <section>
            <h2 className="text-2xl font-light text-white mb-6">
              在社交媒体上找到我
            </h2>
            <div className="flex gap-4">
              <SocialLink
                type="github"
                href={contactInfo.github}
              />
              <SocialLink
                type="linkedin"
                href={contactInfo.linkedin}
              />
              <SocialLink
                type="twitter"
                href={contactInfo.twitter}
              />
              <SocialLink
                type="email"
                href={`mailto:${contactInfo.email}`}
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
