export default function Navbar({ activePage, setActivePage }) {
  return (
    <header className="fixed top-0 inset-x-0 z-30 backdrop-blur-xl bg-ink/70 border-b border-line/40">
      <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setActivePage("home")}
        >
          <div className="h-8 w-8 rounded-2xl bg-gradient-to-tr from-primary-500 to-accent-400 flex items-center justify-center text-xs font-bold">
            SB
          </div>
          <span className="font-semibold tracking-tight text-slate-50">
            SerenityBookings
          </span>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <button
            onClick={() => setActivePage("home")}
            className={activePage === "home" ? "text-slate-50" : "text-slate-400 hover:text-slate-100"}
          >
            Overview
          </button>
          <button
            onClick={() => setActivePage("booking")}
            className={activePage === "booking" ? "text-slate-50" : "text-slate-400 hover:text-slate-100"}
          >
            Book a session
          </button>
        </div>
      </nav>
    </header>
  );
}
