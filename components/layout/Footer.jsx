export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 border-t border-neutral-200 pt-10 md:flex-row md:items-center md:justify-between">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black text-black">
              Vino Agent
            </h3>

            <p className="mt-2 text-gray-500">
              Premium Wine Industry Website Concept
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-8">
            <a
              href="#"
              className="text-gray-500 transition hover:text-[#8B1E3F]"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="text-gray-500 transition hover:text-[#8B1E3F]"
            >
              GitHub
            </a>

            <a
              href="#"
              className="text-gray-500 transition hover:text-[#8B1E3F]"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-10 text-center text-sm text-gray-400">
          © 2026 Vino Agent. Designed & Developed by Amresh Joshi.
        </div>
      </div>
    </footer>
  );
}