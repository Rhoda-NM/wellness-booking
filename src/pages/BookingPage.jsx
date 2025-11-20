import { useEffect, useState } from "react";
import {
  fetchServices,
  fetchTherapistsForService,
  fetchAvailableSlots,
  createBooking,
} from "../api/BookingApi";

export default function BookingPage() {
  const [services, setServices] = useState([]);
  const [therapists, setTherapists] = useState([]);
  const [slots, setSlots] = useState([]);

  const [serviceId, setServiceId] = useState("");
  const [therapistId, setTherapistId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null); // {type, text}

  useEffect(() => {
    fetchServices().then(setServices);
  }, []);

  useEffect(() => {
    if (!serviceId) {
      setTherapists([]);
      setTherapistId("");
      return;
    }
    fetchTherapistsForService(serviceId).then((list) => {
      setTherapists(list);
      setTherapistId(""); // reset selection
    });
  }, [serviceId]);

  useEffect(() => {
    if (!date || !therapistId) {
      setSlots([]);
      return;
    }
    setLoadingSlots(true);
    fetchAvailableSlots({ date, therapistId })
      .then(setSlots)
      .finally(() => setLoadingSlots(false));
  }, [date, therapistId]);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);

    if (!serviceId || !therapistId || !date || !time || !clientName || !clientEmail) {
      setMessage({ type: "error", text: "Please fill in all required fields." });
      return;
    }

    try {
      setSubmitting(true);
      await createBooking({
        serviceId,
        therapistId,
        date,
        time,
        clientName,
        clientEmail,
        notes,
      });

      setMessage({
        type: "success",
        text: "Booking confirmed! A confirmation email has been sent.",
      });

      // reset some fields
      setTime("");
      setNotes("");
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-50">
          Book your wellness session
        </h2>
        <p className="text-sm text-slate-400 max-w-xl">
          Choose your treatment, preferred therapist, and a time that works for you.
          This is a demo UI wired to a mock backend in memory.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-[2fr,1.4fr] gap-6 items-start"
      >
        {/* Left: Booking form */}
        <div className="space-y-4 bg-slate-950/60 border border-slate-800 rounded-3xl p-4 md:p-5">
          <h3 className="text-sm font-semibold text-slate-200 mb-1">Appointment details</h3>

          <div className="grid md:grid-cols-2 gap-4">
            {/* Service */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400">Service *</label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full rounded-2xl bg-slate-900/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Therapist */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400">Therapist *</label>
              <select
                value={therapistId}
                onChange={(e) => setTherapistId(e.target.value)}
                disabled={!serviceId}
                className="w-full rounded-2xl bg-slate-900/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">
                  {serviceId ? "Choose a therapist" : "Select a service first"}
                </option>
                {therapists.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date selector */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400">Date *</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-2xl bg-slate-900/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Time slots */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs text-slate-400">Time slot *</label>
              {loadingSlots && (
                <span className="text-[11px] text-primary-300">Loading slots…</span>
              )}
            </div>

            <div className="min-h-[56px]">
              {!date || !therapistId ? (
                <p className="text-xs text-slate-500">
                  Choose a therapist and date to see available times.
                </p>
              ) : slots.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No slots left for this day. Try another date.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {slots.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setTime(slot)}
                      className={`px-3 py-1.5 rounded-2xl border text-xs ${
                        time === slot
                          ? "bg-primary-500 text-white border-primary-500"
                          : "bg-slate-900/70 text-slate-100 border-slate-700 hover:border-primary-500/70"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Client info */}
          <div className="grid md:grid-cols-2 gap-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400">Your name *</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full rounded-2xl bg-slate-900/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400">Email *</label>
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                className="w-full rounded-2xl bg-slate-900/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-400">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full rounded-2xl bg-slate-900/70 border border-slate-700 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              placeholder="Any preferences or special requests?"
            />
          </div>

          {message && (
            <div
              className={`text-xs px-3 py-2 rounded-2xl border ${
                message.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-200"
                  : "bg-red-500/10 border-red-500/40 text-red-200"
              }`}
            >
              {message.text}
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-2xl bg-primary-500 hover:bg-primary-400 text-sm font-medium text-white shadow-soft disabled:opacity-60"
            >
              {submitting ? "Confirming..." : "Confirm booking"}
            </button>
          </div>
        </div>

        {/* Right: Summary card */}
        <aside className="bg-slate-950/60 border border-slate-800 rounded-3xl p-4 md:p-5 space-y-4 text-xs">
          <h3 className="text-sm font-semibold text-slate-200">
            Booking summary
          </h3>

          <div className="space-y-2">
            <SummaryRow label="Service" value={serviceId ? services.find(s => s.id === serviceId)?.name : "Not selected"} />
            <SummaryRow
              label="Therapist"
              value={therapistId ? therapists.find(t => t.id === therapistId)?.name : "Not selected"}
            />
            <SummaryRow label="Date" value={date || "Not selected"} />
            <SummaryRow label="Time" value={time || "Not selected"} />
          </div>

          <div className="pt-3 border-t border-slate-800 mt-2 space-y-2">
            <p className="text-[11px] text-slate-400">
              In a real app, this panel would show price, estimated duration,
              and policy details. You can wire this to a real backend later
              (Flask + PostgreSQL, etc).
            </p>
          </div>
        </aside>
      </form>
    </section>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-400">{label}</span>
      <span className="text-slate-100">{value}</span>
    </div>
  );
}
