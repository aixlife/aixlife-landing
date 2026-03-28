const products = [
  {
    name: "Product Alpha",
    category: "AI SaaS",
    description: "AI 기반 업무 자동화 플랫폼. 반복 작업을 제거하고 핵심에 집중하세요.",
    status: "Live",
    statusColor: "bg-neon-green",
  },
  {
    name: "Product Beta",
    category: "AI Agent",
    description: "자율형 AI 에이전트. 목표를 주면 스스로 계획하고 실행합니다.",
    status: "Beta",
    statusColor: "bg-neon-blue",
  },
  {
    name: "Product Gamma",
    category: "AI Education",
    description: "AI 활용 교육 프로그램. 실무에 바로 적용 가능한 AI 스킬을 가르칩니다.",
    status: "Coming Soon",
    statusColor: "bg-neon-purple",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-neon-green text-sm font-medium uppercase tracking-widest">
            Products
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            우리가 만드는 것들
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            AI로 직접 만들고, 직접 운영하는 프로덕트
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="group relative overflow-hidden rounded-2xl bg-dark-800 border border-white/5 hover:border-white/15 transition-all duration-500"
            >
              {/* Gradient top bar */}
              <div className="h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink" />

              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">
                    {product.category}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 text-xs ${product.status === "Live" ? "text-neon-green" : product.status === "Beta" ? "text-neon-blue" : "text-neon-purple"}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${product.statusColor}`} />
                    {product.status}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {product.name}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {product.description}
                </p>

                <button className="text-sm text-neon-blue hover:text-neon-blue/80 font-medium transition-colors">
                  자세히 보기 &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
