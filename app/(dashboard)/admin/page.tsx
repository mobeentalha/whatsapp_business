const metrics = [
  { label: "Open approvals", value: "18", tone: "text-cyan-200" },
  { label: "Today’s response rate", value: "96%", tone: "text-emerald-200" },
  { label: "Active staff", value: "24", tone: "text-amber-200" },
];

const queues = [
  "Review incoming lead assignments",
  "Approve broadcast templates",
  "Check escalated customer replies",
];

export default function AdminPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <section className="grid gap-4 sm:grid-cols-3 xl:grid-cols-3">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-xl"
          >
            <p className="text-sm text-slate-300">{metric.label}</p>
            <p className={`mt-4 text-4xl font-semibold ${metric.tone}`}>
              {metric.value}
            </p>
          </article>
        ))}
      </section>

      <aside className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6 shadow-2xl backdrop-blur-xl">
        <h3 className="text-xl font-semibold">Today’s admin queue</h3>
        <ul className="mt-4 space-y-3 text-sm text-slate-300">
          {queues.map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3"
            >
              {item}
            </li>
          ))}
        </ul>
      </aside>

      <section className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl xl:col-span-2">
        <h3 className="text-xl font-semibold">Operations snapshot</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            ["Pending broadcasts", "07"],
            ["Escalated chats", "03"],
            ["Team updates", "12"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-white/5 bg-slate-950/60 p-4"
            >
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-2 text-3xl font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

