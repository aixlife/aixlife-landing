export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xl font-bold text-gradient">AIXLIFE</span>
            <p className="text-sm text-gray-500 mt-1">AI로 제품을 만드는 회사</p>
          </div>

          <div className="flex gap-8">
            {["서비스", "회사 소개", "프로덕트", "팀", "문의"].map((link) => (
              <a
                key={link}
                href={`#${link === "서비스" ? "services" : link === "회사 소개" ? "about" : link === "프로덕트" ? "products" : link === "팀" ? "team" : "contact"}`}
                className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <p className="text-sm text-gray-600">
            &copy; 2024 AIXLIFE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
