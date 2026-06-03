export default function WebsiteShowcase() {
  const features = [
    {
      title: "Personalized Wine Discovery",
      description:
        "Help customers discover wines tailored to their preferences through intelligent recommendations, curated collections, and detailed tasting insights.",
      video: "/videos/vino-1.mp4",
    },
    {
      title: "Seamless Product Exploration",
      description:
        "Enable users to browse wine collections effortlessly with advanced filtering, rich product details, and a streamlined shopping experience.",
      video: "/videos/vino-1.mp4",
    },
    {
      title: "Premium Digital Experience",
      description:
        "Crafted with a modern user interface, smooth interactions, and mobile-first responsiveness to deliver a refined experience across every device.",
      video: "/videos/vino-2.mp4",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-neutral-50 py-32">
      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-[#8B1E3F]/5 blur-3xl" />
      <div className="absolute bottom-20 right-0 h-96 w-96 rounded-full bg-[#8B1E3F]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#8B1E3F]/10 bg-[#8B1E3F]/5 px-5 py-2 text-sm font-semibold text-[#8B1E3F]">
            Platform Capabilities
          </span>

          <h2 className="mt-8 text-5xl font-black tracking-[-0.04em] text-neutral-900 md:text-6xl lg:text-7xl">
            Built for a Modern
            <span className="block text-[#8B1E3F]">
              Wine Experience
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed text-neutral-600">
            Vino Agent combines elegant design, intelligent product
            discovery, and seamless user experiences to help wine brands
            connect with customers, increase engagement, and drive growth.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-24 space-y-16">
          {features.map((item, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-[40px] border border-neutral-100 bg-white shadow-[0_10px_60px_rgba(0,0,0,0.06)] transition-all duration-700 hover:-translate-y-2 hover:shadow-[0_30px_100px_rgba(0,0,0,0.12)]"
            >
              {/* Video Section */}
              <div className="overflow-hidden bg-neutral-100">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="aspect-video w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                >
                  <source src={item.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Content Section */}
              <div className="p-10 md:p-14">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-3xl">
                    <div className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B1E3F]">
                      Feature {String(index + 1).padStart(2, "0")}
                    </div>

                    <h3 className="text-3xl font-bold text-neutral-900 md:text-4xl">
                      {item.title}
                    </h3>

                    <p className="mt-5 text-lg leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#8B1E3F] text-2xl font-bold text-white transition-all duration-500 group-hover:translate-x-1">
                    →
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}