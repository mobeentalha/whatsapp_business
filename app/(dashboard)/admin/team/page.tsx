const teamStats = [
  { label: "Active agents", value: "12" },
  { label: "On leave", value: "03" },
  { label: "New requests", value: "05" },
];

export default function AdminTeamPage() {
  return (
    <div className="grid gap-6">
      <section className="grid gap-4 md:grid-cols-3">
        {teamStats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
          >
            <p className="text-sm text-slate-300">{stat.label}</p>
            <p className="mt-4 text-3xl font-semibold text-cyan-200">
              {stat.value}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl">
        <h3 className="text-xl font-semibold">Team management queue</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[
            "Approve new team member access",
            "Review shift swaps for this week",
            "Check pending performance notes",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/5 bg-white/5 px-4 py-4 text-sm text-slate-300"
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

