export default function DesignPhilosophy() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-[#8B1E3F]/5 blur-3xl" />
      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-[#8B1E3F]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left */}
          <div>
            <span className="inline-flex rounded-full border border-[#E8C7D1] bg-[#FDF7F9] px-4 py-2 text-sm font-medium text-[#8B1E3F]">
              Our Vision
            </span>

            <h2 className="mt-8 text-5xl font-black leading-[0.9] tracking-[-0.05em] text-black md:text-7xl">
              The Future of
              <br />
              Wine Discovery
            </h2>
          </div>

          {/* Right */}
          <div>
            <p className="text-lg md:text-xl leading-relaxed text-gray-600">
              Vino Agent was created to transform how customers discover,
              explore, and engage with premium wines. Every interaction is
              designed to make wine selection more intuitive, personalized,
              and enjoyable for users of all experience levels.
            </p>

            <p className="mt-8 text-lg md:text-xl leading-relaxed text-gray-600">
              By combining modern technology with elegant design, Vino Agent
              delivers a seamless digital experience that helps wineries,
              retailers, and wine enthusiasts connect through intelligent
              recommendations, curated collections, and engaging product
              journeys.
            </p>
          </div>
        </div>

        {/* Principles */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="group rounded-[32px] border border-[#E8C7D1] bg-[#FDF7F9] p-8 md:p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(139,30,63,0.12)]">
            <div className="text-5xl font-black text-[#8B1E3F]">
              01
            </div>

            <h3 className="mt-6 text-2xl font-bold text-black">
              Personalized Discovery
            </h3>

            <p className="mt-4 leading-relaxed text-gray-600">
              Intelligent recommendations help users discover wines that
              match their unique tastes, preferences, and purchasing
              behavior.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group rounded-[32px] border border-[#E8C7D1] bg-[#FDF7F9] p-8 md:p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(139,30,63,0.12)]">
            <div className="text-5xl font-black text-[#8B1E3F]">
              02
            </div>

            <h3 className="mt-6 text-2xl font-bold text-black">
              Seamless Exploration
            </h3>

            <p className="mt-4 leading-relaxed text-gray-600">
              Rich product information, advanced filtering, and intuitive
              navigation create an effortless wine browsing experience.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group rounded-[32px] border border-[#E8C7D1] bg-[#FDF7F9] p-8 md:p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(139,30,63,0.12)]">
            <div className="text-5xl font-black text-[#8B1E3F]">
              03
            </div>

            <h3 className="mt-6 text-2xl font-bold text-black">
              Premium Experience
            </h3>

            <p className="mt-4 leading-relaxed text-gray-600">
              Crafted with elegance and performance in mind, delivering a
              refined digital journey across desktop, tablet, and mobile
              devices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}