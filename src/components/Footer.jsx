export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-ink/80">
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} SerenityBookings. Crafted for wellness teams.</p>
        <p className="text-slate-600">
          Built with <span className="text-primary-300 font-medium">React + Tailwind</span>
        </p>
      </div>
    </footer>
  );
}
