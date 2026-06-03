export default function ProjectImpact() {
  const impacts = [
    {
      title: "AI-Powered Insights",
      description:
        "Transforming complex wine market data into actionable intelligence that helps businesses make faster and more confident decisions.",
    },
    {
      title: "Operational Efficiency",
      description:
        "Streamlining inventory management, sourcing workflows, and day-to-day operations through intelligent automation.",
    },
    {
      title: "Business Growth",
      description:
        "Helping wine merchants, distributors, and retailers unlock new opportunities through data-driven decision making.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fcf8f9] to-white py-20 md:py-32">
      {/* Background Effects */}
      <div className="absolute left-0 top-20 h-48 w-48 md:h-72 md:w-72 rounded-full bg-[#8B1E3F]/5 blur-3xl" />
      <div className="absolute right-0 bottom-20 h-48 w-48 md:h-72 md:w-72 rounded-full bg-[#8B1E3F]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-5 py-2 text-sm font-medium text-[#8B1E3F] shadow-sm transition-all duration-300 hover:scale-105">
            Business Impact
          </span>

          <h2 className="mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-black">
            Delivering Measurable
            <span className="block text-[#8B1E3F]">
              Value To Wine Businesses
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-gray-600">
            VinoAgent empowers wine professionals with intelligent insights,
            streamlined operations, and scalable solutions that help
            businesses make smarter decisions and achieve sustainable growth.
          </p>
        </div>

        {/* Impact Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {impacts.map((item, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-neutral-200 bg-white p-8 transition-all duration-500 hover:-translate-y-3 hover:border-[#8B1E3F]/30 hover:shadow-[0_25px_80px_rgba(139,30,63,0.12)]"
            >
              <h3 className="text-2xl font-bold text-black transition-colors duration-300 group-hover:text-[#8B1E3F]">
                {item.title}
              </h3>

              <p className="mt-4 leading-relaxed text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 rounded-3xl border border-neutral-200 bg-white p-8 md:p-12 text-center shadow-sm">
          <h3 className="text-2xl md:text-3xl font-bold text-black">
            Empowering The Future Of Wine Commerce
          </h3>

          <p className="mx-auto mt-4 max-w-3xl text-gray-600 leading-relaxed">
            By combining artificial intelligence, market intelligence,
            and operational automation, VinoAgent helps wine businesses
            operate more efficiently, identify new opportunities, and
            make data-driven decisions with confidence.
          </p>
        </div>
      </div>
    </section>
  );
}