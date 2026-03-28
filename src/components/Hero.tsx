export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[128px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-block px-4 py-1.5 mb-8 border border-neon-blue/30 rounded-full bg-neon-blue/5">
          <span className="text-neon-blue text-sm font-medium">
            AI-Native Product Company
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          <span className="text-white">AI로 제품을</span>
          <br />
          <span className="text-gradient">직접 만듭니다</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          기획부터 개발, 운영까지. AI-native 프로세스로
          <br className="hidden md:block" />
          세상에 없던 제품을 빠르고 정확하게 만들어냅니다.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://open.kakao.com/me/naminsoo_ai"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold rounded-xl hover:opacity-90 transition-opacity duration-300 glow-blue"
          >
            프로젝트 상담하기
          </a>
          <a
            href="#products"
            className="px-8 py-4 border border-white/10 text-gray-300 font-semibold rounded-xl hover:border-white/30 hover:text-white transition-all duration-300"
          >
            프로덕트 보기
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: "10+", label: "AI 프로덕트" },
            { value: "50K+", label: "사용자" },
            { value: "99%", label: "자동화율" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
