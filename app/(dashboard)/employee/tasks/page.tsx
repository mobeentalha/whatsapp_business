const tasks = [
  "Respond to assigned customer threads",
  "Update CRM notes after every call",
  "Send follow-up message for today’s leads",
];

export default function EmployeeTasksPage() {
  return (
    <section className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h3 className="text-xl font-semibold">My tasks</h3>
      <div className="mt-5 space-y-3">
        {tasks.map((task) => (
          <div
            key={task}
            className="rounded-2xl border border-white/5 bg-slate-950/60 px-4 py-4 text-sm text-slate-300"
          >
            {task}
          </div>
        ))}
      </div>
    </section>
  );
}

