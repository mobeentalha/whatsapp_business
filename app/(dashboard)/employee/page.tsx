const stats = [
  { label: "Assigned tasks", value: "09" },
  { label: "Completed today", value: "06" },
  { label: "Unread messages", value: "04" },
];

const focusItems = [
  "Follow up with lead batch A-18",
  "Confirm attendance before 10:00 AM",
  "Reply to customer escalation thread",
];

export default function EmployeePage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="grid gap-4 sm:grid-cols-3 xl:grid-cols-3">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-xl"
          >
            <p className="text-sm text-slate-300">{stat.label}</p>
            <p className="mt-4 text-4xl font-semibold text-emerald-200">
              {stat.value}
            </p>
          </article>
        ))}
      </section>

      <aside className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6 shadow-2xl backdrop-blur-xl">
        <h3 className="text-xl font-semibold">Focus for today</h3>
        <ul className="mt-4 space-y-3 text-sm text-slate-300">
          {focusItems.map((item) => (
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
        <h3 className="text-xl font-semibold">Shift timeline</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            ["Check-in", "09:00 AM"],
            ["Team sync", "11:30 AM"],
            ["Wrap-up", "05:00 PM"],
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

