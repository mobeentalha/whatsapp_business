export default function EmployeeAttendancePage() {
  return (
    <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <h3 className="text-xl font-semibold">Attendance status</h3>
        <p className="mt-4 text-sm text-slate-300">
          Checked in at 09:02 AM. Shift ends at 05:00 PM.
        </p>
        <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-4 text-sm text-emerald-100">
          Present and on schedule
        </div>
      </section>

      <section className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6 backdrop-blur-xl">
        <h3 className="text-xl font-semibold">Shift notes</h3>
        <div className="mt-5 space-y-3 text-sm text-slate-300">
          <p className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
            Morning standup completed.
          </p>
          <p className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
            No pending leave requests for today.
          </p>
          <p className="rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
            Afternoon follow-ups are the main priority.
          </p>
        </div>
      </section>
    </div>
  );
}

