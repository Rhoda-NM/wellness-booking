export default function HomeHero({ onBookNow }) {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <div className="space-y-6">
        <span className="inline-flex items-center rounded-full border border-primary-500/40 bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-100">
          Simple Booking Platform · Wellness
        </span>

        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-50">
          Fill your spa calendar,
          <span className="text-primary-300"> without the back-and-forth.</span>
        </h1>

        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
          SerenityBookings lets your clients schedule massages, facials, and therapy
          sessions in a few clicks. Smart time slots, instant confirmations, and a
          clean dashboard — even if your “backend” is just you for now.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={onBookNow}
            className="px-5 py-2.5 rounded-2xl bg-primary-500 hover:bg-primary-400 text-sm font-medium text-white shadow-soft transition"
          >
            Book a demo session
          </button>
          <button className="px-5 py-2.5 rounded-2xl border border-slate-700 text-sm font-medium text-slate-200 hover:bg-slate-900/60">
            View booking UI
          </button>
        </div>

        <div className="flex gap-6 pt-4 text-xs text-slate-400">
          <div>
            <p className="text-slate-200 font-semibold">2x fewer no-shows</p>
            <p>with automatic reminders</p>
          </div>
          <div>
            <p className="text-slate-200 font-semibold">Under 30 seconds</p>
            <p>for a client to book</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -inset-10 bg-primary-500/20 blur-3xl opacity-50" />
        <div className="relative bg-slate-900/90 border border-line/60 rounded-3xl shadow-soft p-4 md:p-6 space-y-4">
          <p className="text-xs text-slate-400 font-medium">Today · Wellness Spa</p>

          {/* Fake mini schedule preview */}
          <div className="space-y-3 text-xs">
            {[
              { time: "09:00 AM", name: "Deep Tissue Massage", client: "Amina" },
              { time: "10:30 AM", name: "Aromatherapy Facial", client: "James" },
              { time: "12:00 PM", name: "Hot Stone Therapy", client: "Lynn" },
            ].map((item) => (
              <div
                key={item.time}
                className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2"
              >
                <div>
                  <p className="text-slate-100 font-medium">{item.name}</p>
                  <p className="text-slate-400 text-[11px]">{item.client}</p>
                </div>
                <span className="text-[11px] px-2 py-1 rounded-xl bg-primary-500/15 text-primary-100 border border-primary-500/40">
                  {item.time}
                </span>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-slate-500">
            This is a preview of the schedule view your spa team would see.
          </p>
        </div>
      </div>
    </section>
  );
}
