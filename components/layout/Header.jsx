export default function Header() {
  return (
    <header className="fixed top-8 left-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-6">

        <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/20 backdrop-blur-3xl px-8 py-5">

          <h2 className="text-3xl font-bold text-white">
            Vino Agent
          </h2>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-7 py-3 text-black font-semibold"
          >
            Contact Us
          </a>

        </div>

      </div>
    </header>
  );
}