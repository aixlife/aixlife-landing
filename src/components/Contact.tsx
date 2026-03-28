"use client";

import { useState, type FormEvent } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <span className="text-neon-blue text-sm font-medium uppercase tracking-widest">
              Contact
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              함께 만들어볼까요?
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              프로젝트 상담, 채용 문의, 파트너십 제안 등
              <br />
              어떤 이야기든 환영합니다.
            </p>

            <div className="space-y-6">
              {[
                { label: "이메일", value: "hello@aixlife.co", icon: "✉️" },
                { label: "위치", value: "서울, 대한민국", icon: "📍" },
                { label: "응답 시간", value: "24시간 이내", icon: "⚡" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <div className="text-sm text-gray-500">{item.label}</div>
                    <div className="text-gray-200">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className="p-8 rounded-2xl bg-dark-800 border border-white/5">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  감사합니다!
                </h3>
                <p className="text-gray-400">
                  빠른 시일 내에 연락드리겠습니다.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">이름</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:border-neon-blue/50 focus:outline-none transition-colors"
                    placeholder="홍길동"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">이메일</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:border-neon-blue/50 focus:outline-none transition-colors"
                    placeholder="hello@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">문의 유형</label>
                  <select className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl text-white focus:border-neon-blue/50 focus:outline-none transition-colors">
                    <option value="project">프로젝트 상담</option>
                    <option value="hire">채용 문의</option>
                    <option value="partner">파트너십</option>
                    <option value="other">기타</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">메시지</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-dark-900 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:border-neon-blue/50 focus:outline-none transition-colors resize-none"
                    placeholder="어떤 이야기를 나누고 싶으신가요?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold rounded-xl hover:opacity-90 transition-opacity duration-300 glow-blue"
                >
                  메시지 보내기
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
