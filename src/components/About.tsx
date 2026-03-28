const values = [
  {
    number: "01",
    title: "AI-First",
    description: "모든 의사결정과 실행의 중심에 AI가 있습니다. 인간은 방향을 잡고, AI가 실행합니다.",
  },
  {
    number: "02",
    title: "Speed Over Perfection",
    description: "완벽보다 속도. 빠르게 만들고, 빠르게 검증하고, 빠르게 개선합니다.",
  },
  {
    number: "03",
    title: "Build to Ship",
    description: "만드는 것에 그치지 않습니다. 사용자에게 전달되어야 비로소 제품입니다.",
  },
  {
    number: "04",
    title: "Compound Effect",
    description: "매일의 작은 개선이 복리로 쌓입니다. AI가 이 복리 효과를 가속합니다.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-32 relative bg-dark-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="text-neon-purple text-sm font-medium uppercase tracking-widest">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              AI가 만드는
              <br />
              <span className="text-gradient">새로운 기준</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              AIXLIFE는 AI를 활용하는 회사가 아닙니다.
              AI가 곧 팀이고, AI로 직접 제품을 설계하고 만드는 회사입니다.
              <br /><br />
              한 사람이 AI와 함께 10명분의 일을 해내는 것.
              그것이 우리가 증명하고 있는 가능성입니다.
            </p>
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-blue">2024</div>
                <div className="text-sm text-gray-500 mt-1">설립</div>
              </div>
              <div className="w-px bg-white/10" />
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-purple">1인</div>
                <div className="text-sm text-gray-500 mt-1">AI Company</div>
              </div>
              <div className="w-px bg-white/10" />
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-green">10x</div>
                <div className="text-sm text-gray-500 mt-1">생산성</div>
              </div>
            </div>
          </div>

          {/* Right - Values */}
          <div className="space-y-6">
            {values.map((value) => (
              <div
                key={value.number}
                className="group flex gap-6 p-6 rounded-xl bg-dark-900/50 border border-white/5 hover:border-neon-purple/30 transition-all duration-300"
              >
                <span className="text-3xl font-bold text-dark-500 group-hover:text-neon-purple/50 transition-colors">
                  {value.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {value.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
