export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fcf8f9] to-white py-24">
      {/* Background Effects */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-[#8B1E3F]/10 blur-3xl" />
      <div className="absolute right-0 bottom-20 h-72 w-72 rounded-full bg-[#8B1E3F]/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Badge */}
        <div className="mb-8">
          <span className="inline-flex items-center rounded-full border border-[#8B1E3F]/20 bg-white px-4 py-2 text-sm font-medium text-[#8B1E3F] shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md">
            Case Study
          </span>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div>
            <h2 className="text-5xl md:text-7xl font-black text-black transition-all duration-500 hover:text-[#8B1E3F] hover:tracking-tight">
              VinoAgent
            </h2>

            <h3 className="mt-6 text-2xl md:text-4xl font-bold text-[#8B1E3F] leading-tight">
              AI-Powered Wine Intelligence
              <br />
              For Modern Wine Businesses
            </h3>

            <p className="mt-8 text-lg text-gray-600 leading-relaxed">
              VinoAgent is an advanced AI-powered platform built specifically
              for the wine industry. It enables merchants, distributors,
              retailers, and collectors to optimize inventory management,
              analyze market trends, and streamline sourcing decisions through
              intelligent automation.
            </p>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              By combining industry expertise with modern technology,
              VinoAgent transforms complex workflows into a seamless digital
              experience, empowering wine professionals with the insights
              they need to operate more efficiently, reduce manual effort,
              and drive sustainable business growth.
            </p>
          </div>

          {/* Right Card */}
          <div className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:border-[#8B1E3F]/30 hover:shadow-[0_25px_80px_rgba(139,30,63,0.15)]">
            <div className="space-y-8">
              <div>
                <p className="text-sm uppercase tracking-widest text-gray-400">
                  Industry
                </p>
                <h4 className="mt-2 text-2xl font-bold transition-colors duration-300 group-hover:text-[#8B1E3F]">
                  Wine Intelligence
                </h4>
              </div>

              <hr className="border-gray-200" />

              <div>
                <p className="text-sm uppercase tracking-widest text-gray-400">
                  Platform
                </p>
                <h4 className="mt-2 text-2xl font-bold transition-colors duration-300 group-hover:text-[#8B1E3F]">
                  AI-Powered Business Platform
                </h4>
              </div>

              <hr className="border-gray-200" />

              <div>
                <p className="text-sm uppercase tracking-widest text-gray-400">
                  Purpose
                </p>
                <h4 className="mt-2 text-2xl font-bold transition-colors duration-300 group-hover:text-[#8B1E3F]">
                  Smarter Wine Operations
                </h4>
              </div>

              <hr className="border-gray-200" />

              <div>
                <p className="text-sm uppercase tracking-widest text-gray-400">
                  Value Delivered
                </p>
                <h4 className="mt-2 text-2xl font-bold transition-colors duration-300 group-hover:text-[#8B1E3F]">
                  Data-Driven Decision Making
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <div className="group border border-gray-200 rounded-3xl bg-white p-8 transition-all duration-500 hover:-translate-y-3 hover:border-[#8B1E3F]/30 hover:shadow-[0_20px_60px_rgba(139,30,63,0.12)]">
            <h4 className="text-3xl font-black text-[#8B1E3F] transition-transform duration-300 group-hover:scale-105">
              Intelligence
            </h4>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Transforming complex wine data into actionable business insights
              through advanced artificial intelligence and automation.
            </p>
          </div>

          <div className="group border border-gray-200 rounded-3xl bg-white p-8 transition-all duration-500 hover:-translate-y-3 hover:border-[#8B1E3F]/30 hover:shadow-[0_20px_60px_rgba(139,30,63,0.12)]">
            <h4 className="text-3xl font-black text-[#8B1E3F] transition-transform duration-300 group-hover:scale-105">
              Insights
            </h4>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Real-time inventory visibility, pricing intelligence, and
              market analytics designed specifically for wine professionals.
            </p>
          </div>

          <div className="group border border-gray-200 rounded-3xl bg-white p-8 transition-all duration-500 hover:-translate-y-3 hover:border-[#8B1E3F]/30 hover:shadow-[0_20px_60px_rgba(139,30,63,0.12)]">
            <h4 className="text-3xl font-black text-[#8B1E3F] transition-transform duration-300 group-hover:scale-105">
              Growth
            </h4>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Empowering merchants, distributors, and retailers to scale
              operations efficiently while reducing manual workloads.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}