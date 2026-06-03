export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/vino-hero.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-start pt-[140px] md:pt-[160px]">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div
            className="
              relative
              max-w-[480px]
              overflow-hidden
              rounded-[28px]
              border border-white/10
              bg-white/10
              backdrop-blur-2xl
              p-6 md:p-8
              shadow-[0_20px_80px_rgba(0,0,0,0.35)]
            "
          >
            <div className="relative z-10">
              {/* Accent Line */}
              <div className="mb-5 h-1 w-16 rounded-full bg-[#8B1E3F]" />

              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
                <div className="h-2 w-2 rounded-full bg-[#8B1E3F]" />
                <span className="text-xs md:text-sm text-white">
                  Technology Partner For Wine Brands
                </span>
              </div>

              {/* Heading */}
              <h1 className="mt-6 text-4xl md:text-6xl font-black leading-[0.88] tracking-[-0.06em] text-white">
                Digital Growth
                <br />
                For
                <span className="block text-[#8B1E3F]">
                  Wine Brands
                </span>
              </h1>

              {/* Description */}
              <p className="mt-5 max-w-sm text-sm md:text-base leading-relaxed text-white/75">
                Websites, eCommerce and digital experiences crafted
                exclusively for modern wine brands.
              </p>

              {/* CTA */}
              <div className="mt-8">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    rounded-full
                    bg-[#8B1E3F]
                    px-7
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    transition-all
                    hover:bg-[#721835]
                    hover:scale-105
                  "
                >
                  Let's Talk
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}