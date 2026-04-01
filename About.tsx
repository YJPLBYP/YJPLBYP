/**
 * About Page
 * Design: Hacker Zine - minimalist profile with terminal aesthetic
 * Features: researcher bio, skills, tools, contact info
 */

import { useTheme } from '@/contexts/ThemeContext';
import { Github, Twitter, Mail, Shield, Terminal, Code2, Award, BookOpen } from 'lucide-react';
import TagPill from '@/components/TagPill';

const AVATAR_IMG =
  'https://d2xsxph8kpxj0f.cloudfront.net/310519663502338621/R9CiYMd9vUY86Cv4sPQyZp/about-avatar-UGVfY8h7VgkjFg5C3FwCMp.webp';

const skills = [
  { category: 'Binary Exploitation', items: ['Stack Overflow', 'Heap Exploitation', 'ROP Chains', 'Format String', 'Kernel Pwn'] },
  { category: 'Reverse Engineering', items: ['IDA Pro', 'Ghidra', 'Binary Ninja', 'GDB / pwndbg', 'Frida'] },
  { category: 'CTF & Research', items: ['pwn', 'rev', 'crypto', 'forensics', 'web'] },
  { category: 'Tools & Languages', items: ['Python / pwntools', 'C / C++', 'Assembly (x86-64)', 'Rust', 'GDB scripting'] },
];

const achievements = [
  { icon: '🏆', text: 'CTF競賽參與者，專注於 pwn 與 rev 類別' },
  { icon: '🔬', text: '二進位漏洞挖掘研究，發表多篇技術分析' },
  { icon: '📚', text: '持續學習最新的漏洞利用技術與防禦機制' },
  { icon: '🛡️', text: '資訊安全教育推廣，撰寫入門教學文章' },
];

const researchAreas = [
  'pwn', 'ctf', 'binary-exploitation', 'reverse-engineering', 'heap', 'rop', 'writeup',
];

export default function About() {
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen animate-fade-in-up">
      <div className="container py-8">
        <div className="max-w-3xl">
          {/* Profile header */}
          <div
            className="flex flex-col sm:flex-row gap-6 items-start mb-10 pb-8 border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div
                className="w-24 h-24 rounded-sm overflow-hidden"
                style={{ border: '2px solid var(--border)' }}
              >
                <img
                  src={AVATAR_IMG}
                  alt="Researcher Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1
                  className="text-xl font-mono font-bold"
                  style={{ color: 'var(--foreground)' }}
                >
                  Security Researcher
                </h1>
                <span
                  className="text-xs font-mono px-1.5 py-0.5 rounded-sm"
                  style={{
                    background: 'color-mix(in oklch, var(--color-green) 10%, transparent)',
                    color: 'var(--color-green)',
                    border: '1px solid color-mix(in oklch, var(--color-green) 30%, transparent)',
                  }}
                >
                  [ACTIVE]
                </span>
              </div>

              <p
                className="text-sm font-mono mb-3"
                style={{ color: 'var(--color-blue)' }}
              >
                ~/binary-exploitation-researcher
              </p>

              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: 'var(--muted-foreground)' }}
              >
                專注於二進位漏洞挖掘與資訊安全研究。熱衷於 CTF 競賽，特別是 pwn 與 reverse engineering 類別。
                這個部落格記錄了我的研究心得、CTF writeup 以及各種漏洞利用技術的深入分析。
              </p>

              {/* Social links */}
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono transition-colors"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  <Github size={13} />
                  GitHub
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono transition-colors"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  <Twitter size={13} />
                  Twitter
                </a>
                <a
                  href="mailto:researcher@example.com"
                  className="flex items-center gap-1.5 text-xs font-mono transition-colors"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  <Mail size={13} />
                  Email
                </a>
              </div>
            </div>
          </div>

          {/* Research areas */}
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={14} style={{ color: 'var(--color-blue)' }} />
              <h2
                className="text-sm font-mono font-semibold uppercase tracking-widest"
                style={{ color: 'var(--muted-foreground)' }}
              >
                Research Areas
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {researchAreas.map((tag) => (
                <TagPill key={tag} tag={tag} size="md" />
              ))}
            </div>
          </section>

          {/* About text */}
          <section
            className="mb-8 pb-8 border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Terminal size={14} style={{ color: 'var(--color-blue)' }} />
              <h2
                className="text-sm font-mono font-semibold uppercase tracking-widest"
                style={{ color: 'var(--muted-foreground)' }}
              >
                whoami
              </h2>
            </div>

            <div
              className="p-4 rounded-sm font-mono text-sm leading-relaxed mb-4"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                color: 'var(--foreground)',
              }}
            >
              <p className="mb-2">
                <span style={{ color: 'var(--color-green)' }}>$</span>{' '}
                <span style={{ color: 'var(--color-blue)' }}>cat</span> about.txt
              </p>
              <div
                className="pl-4 border-l-2 space-y-2"
                style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}
              >
                <p>
                  我是一名資訊安全研究者，專注於底層系統安全與二進位漏洞挖掘。
                  從大學時期開始接觸 CTF 競賽，逐漸深入研究 pwn 與 reverse engineering 領域。
                </p>
                <p>
                  目前的研究方向包括：現代 glibc heap 漏洞利用技術、Linux kernel 安全機制分析、
                  以及各種繞過現代防禦機制（ASLR、PIE、Stack Canary、RELRO）的方法。
                </p>
                <p>
                  這個部落格的目的是記錄學習過程，分享研究心得，並希望能幫助更多人進入資訊安全這個領域。
                  所有技術內容僅供教育目的，請合法、負責任地使用。
                </p>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section
            className="mb-8 pb-8 border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Code2 size={14} style={{ color: 'var(--color-blue)' }} />
              <h2
                className="text-sm font-mono font-semibold uppercase tracking-widest"
                style={{ color: 'var(--muted-foreground)' }}
              >
                Skills & Tools
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill.category}
                  className="p-4 rounded-sm"
                  style={{
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <h3
                    className="text-xs font-mono font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: 'var(--color-blue)' }}
                  >
                    {skill.category}
                  </h3>
                  <ul className="space-y-1">
                    {skill.items.map((item) => (
                      <li
                        key={item}
                        className="text-xs font-mono flex items-center gap-2"
                        style={{ color: 'var(--muted-foreground)' }}
                      >
                        <span style={{ color: 'var(--color-green)' }}>›</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Award size={14} style={{ color: 'var(--color-blue)' }} />
              <h2
                className="text-sm font-mono font-semibold uppercase tracking-widest"
                style={{ color: 'var(--muted-foreground)' }}
              >
                Highlights
              </h2>
            </div>
            <div className="space-y-2">
              {achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-sm"
                  style={{
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <span className="text-base flex-shrink-0 mt-0.5">{item.icon}</span>
                  <p
                    className="text-sm"
                    style={{ color: 'var(--muted-foreground)' }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Disclaimer */}
          <div
            className="p-4 rounded-sm"
            style={{
              background: 'color-mix(in oklch, var(--color-yellow) 5%, transparent)',
              border: '1px solid color-mix(in oklch, var(--color-yellow) 25%, transparent)',
            }}
          >
            <p
              className="text-xs font-mono leading-relaxed"
              style={{ color: 'var(--muted-foreground)' }}
            >
              <span style={{ color: 'var(--color-yellow)' }}>⚠ DISCLAIMER:</span>{' '}
              本部落格所有技術內容僅供教育目的與合法的 CTF 競賽使用。
              請勿將這些技術用於未授權的系統。作者不對任何濫用行為負責。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
