export default function TechStack() {
  const capabilities = [
    {
      title: "AI Intelligence",
      description:
        "Transform complex wine data into actionable recommendations that support faster and more informed business decisions.",
    },
    {
      title: "Inventory Visibility",
      description:
        "Gain complete oversight of inventory, pricing, and product availability through a centralized platform.",
    },
    {
      title: "Market Insights",
      description:
        "Access real-time analytics and industry intelligence to identify opportunities and optimize purchasing strategies.",
    },
    {
      title: "Operational Efficiency",
      description:
        "Reduce manual workflows and streamline sourcing, inventory management, and day-to-day operations.",
    },
  ];

  const process = [
    {
      number: "01",
      title: "Data Collection",
      description:
        "Aggregating inventory, pricing, and market data from multiple trusted sources.",
    },
    {
      number: "02",
      title: "AI Analysis",
      description:
        "Processing large datasets to identify patterns, opportunities, and market trends.",
    },
    {
      number: "03",
      title: "Smart Recommendations",
      description:
        "Delivering actionable insights that support faster and smarter business decisions.",
    },
    {
      number: "04",
      title: "Business Growth",
      description:
        "Helping wine businesses improve efficiency, profitability, and long-term scalability.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#fcf8f9] to-white py-20 md:py-32">
      {/* Background */}
      <div className="absolute left-0 top-20 h-48 w-48 md:h-72 md:w-72 rounded-full bg-[#8B1E3F]/5 blur-3xl" />
      <div className="absolute right-0 bottom-20 h-48 w-48 md:h-72 md:w-72 rounded-full bg-[#8B1E3F]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-5 py-2 text-sm font-medium text-[#8B1E3F] shadow-sm transition-all duration-300 hover:scale-105">
            Platform Capabilities
          </span>

          <h2 className="mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-black">
            Why Wine Businesses
            <span className="block text-[#8B1E3F]">
              Choose VinoAgent
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-gray-600">
            VinoAgent empowers wine professionals with AI-driven insights,
            inventory intelligence, and market analytics that simplify
            decision-making, improve operational efficiency, and unlock
            sustainable business growth.
          </p>
        </div>

        {/* Capability Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {capabilities.map((item, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8 transition-all duration-500 hover:-translate-y-3 hover:border-[#8B1E3F]/30 hover:shadow-[0_25px_80px_rgba(139,30,63,0.12)]"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-black transition-colors duration-300 group-hover:text-[#8B1E3F]">
                {item.title}
              </h3>

              <p className="mt-4 leading-relaxed text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Process */}
        <div className="mt-20 rounded-[32px] border border-neutral-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div
                key={index}
                className="group transition-all duration-300 hover:translate-y-[-4px]"
              >
                <div className="text-4xl sm:text-5xl font-black text-[#8B1E3F] transition-transform duration-300 group-hover:scale-110">
                  {step.number}
                </div>

                <h4 className="mt-4 text-lg sm:text-xl font-bold text-black">
                  {step.title}
                </h4>

                <p className="mt-3 text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}