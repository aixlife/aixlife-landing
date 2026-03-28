"use client";

import { useState } from "react";

const navLinks = [
  { href: "#services", label: "서비스" },
  { href: "#about", label: "회사 소개" },
  { href: "#products", label: "프로덕트" },
  { href: "#team", label: "팀" },
  { href: "#contact", label: "문의" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold text-gradient">
          AIXLIFE
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-400 hover:text-neon-blue transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://open.kakao.com/me/naminsoo_ai"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue rounded-lg text-sm font-medium hover:bg-neon-blue/20 transition-all duration-300"
          >
            상담 신청
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-400 hover:text-white"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-800/95 backdrop-blur-xl border-t border-white/5">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-neon-blue transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
