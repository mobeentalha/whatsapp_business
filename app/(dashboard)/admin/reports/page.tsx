const reportCards = [
  { label: "Broadcast reach", value: "1,284" },
  { label: "Avg. response time", value: "2m 14s" },
  { label: "Escalation rate", value: "4.6%" },
];

export default function AdminReportsPage() {
  return (
    <div className="grid gap-6">
      <section className="grid gap-4 md:grid-cols-3">
        {reportCards.map((card) => (
          <article
            key={card.label}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
          >
            <p className="text-sm text-slate-300">{card.label}</p>
            <p className="mt-4 text-3xl font-semibold text-sky-200">
              {card.value}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl">
        <h3 className="text-xl font-semibold">Weekly trend summary</h3>
        <div className="mt-5 space-y-3 text-sm text-slate-300">
          <p className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
            Broadcast activity is trending up compared with last week.
          </p>
          <p className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
            Customer reply times are stable, with a slight improvement in the
            afternoon shift.
          </p>
          <p className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
            Escalations are mostly concentrated in new lead follow-ups.
          </p>
        </div>
      </section>
    </div>
  );
}

