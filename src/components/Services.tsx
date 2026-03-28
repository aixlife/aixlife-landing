const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "AI 제품 개발",
    description: "아이디어에서 런칭까지, AI가 주도하는 풀사이클 프로덕트 개발. 기획, 디자인, 개발을 AI-native로 처리합니다.",
    iconClass: "bg-neon-blue/10 text-neon-blue",
    hoverClass: "group-hover:bg-neon-blue/5",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "AI 자동화 솔루션",
    description: "반복적인 업무를 AI로 자동화합니다. 데이터 처리, 콘텐츠 생성, 워크플로우 최적화까지.",
    iconClass: "bg-neon-purple/10 text-neon-purple",
    hoverClass: "group-hover:bg-neon-purple/5",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: "AI 컨설팅",
    description: "조직에 맞는 AI 전략을 설계합니다. 도입 로드맵, 기술 선정, 팀 교육까지 함께합니다.",
    iconClass: "bg-neon-green/10 text-neon-green",
    hoverClass: "group-hover:bg-neon-green/5",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-neon-blue text-sm font-medium uppercase tracking-widest">
            Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            무엇을 하는 회사인가요?
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            AI를 도구로 쓰는 게 아니라, AI가 곧 팀입니다
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative p-8 rounded-2xl bg-dark-800 border border-white/5 hover:border-white/10 transition-all duration-500"
            >
              <div className={`inline-flex p-3 rounded-xl ${service.iconClass} mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
              <div className={`absolute inset-0 rounded-2xl opacity-0 ${service.hoverClass} transition-opacity duration-500 -z-10`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
