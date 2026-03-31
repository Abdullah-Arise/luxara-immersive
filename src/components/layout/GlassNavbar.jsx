import brandLogo from "../../assets/logo.png";

function GlassNavbar({ links }) {
  return (
    <header className="relative z-20 px-6 pt-6 md:px-10 md:pt-8 lg:px-16">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-zinc-700/50 bg-zinc-900/45 px-5 py-3 backdrop-blur-lg md:px-7">
        <div className="flex items-center gap-3">
          <img
            src={brandLogo}
            alt="Luxara brand logo"
            decoding="async"
            className="h-8 w-8 rounded-full border border-zinc-600/70 object-cover"
          />
          <div className="text-xs font-semibold uppercase tracking-[0.35em] text-zinc-100 md:text-sm">
            Luxara
          </div>
        </div>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="text-xs uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-200 hover:text-zinc-50"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-full border border-zinc-700/70 bg-zinc-800/60 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-zinc-100"
        >
          Enter Store
        </button>
      </nav>
    </header>
  );
}

export default GlassNavbar;
