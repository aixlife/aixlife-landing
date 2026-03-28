export default function Team() {
  return (
    <section id="team" className="py-32 relative bg-dark-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-neon-pink text-sm font-medium uppercase tracking-widest">
            Team
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            1인 + AI = 무한 팀
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            한 사람의 비전과 AI의 실행력이 만나면, 조직의 한계를 넘어섭니다
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Founder card */}
          <div className="relative p-8 md:p-12 rounded-2xl bg-dark-900 border border-white/5 text-center">
            <div className="absolute inset-0 rounded-2xl bg-gradient-radial opacity-50" />
            <div className="relative z-10">
              {/* Avatar placeholder */}
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                <span className="text-3xl font-bold text-white">A</span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1">Founder & CEO</h3>
              <p className="text-neon-blue mb-6">AIXLIFE</p>

              <p className="text-gray-400 leading-relaxed max-w-lg mx-auto mb-8">
                AI를 도구가 아닌 동료로 활용하여 1인 기업의 새로운 가능성을 열어가고 있습니다.
                기획, 개발, 디자인, 마케팅 — AI와 함께라면 한 사람이 모든 것을 만들 수 있습니다.
              </p>

              {/* AI Team composition */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { role: "전략 AI", icon: "🧠" },
                  { role: "개발 AI", icon: "💻" },
                  { role: "디자인 AI", icon: "🎨" },
                  { role: "마케팅 AI", icon: "📈" },
                ].map((member) => (
                  <div
                    key={member.role}
                    className="p-4 rounded-xl bg-dark-800 border border-white/5"
                  >
                    <div className="text-2xl mb-2">{member.icon}</div>
                    <div className="text-sm text-gray-300 font-medium">{member.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hiring CTA */}
          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-neon-purple/10 to-neon-blue/10 border border-neon-purple/20 text-center">
            <h3 className="text-xl font-semibold text-white mb-2">
              함께 만들 사람을 찾습니다
            </h3>
            <p className="text-gray-400 mb-6">
              AI와 함께 일하는 새로운 방식에 관심이 있다면, 지금 합류하세요.
            </p>
            <a
              href="#contact"
              className="inline-block px-6 py-3 bg-neon-purple/20 border border-neon-purple/30 text-neon-purple rounded-xl font-medium hover:bg-neon-purple/30 transition-all duration-300"
            >
              채용 문의하기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
