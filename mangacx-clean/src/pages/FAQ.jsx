export default function FAQ() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
          FAQ
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Questions teams ask before getting started
        </h2>
      </div>

      <div className="mt-10 space-y-4">
        {[
          [
            "What if I already have an internal team?",
            "Mangacx can support existing teams by handling overflow, structured routing, or selected support functions.",
          ],
          [
            "What if I need both billing and technical support?",
            "The workflow can be designed to separate issue types and escalate each one through the right path.",
          ],
          [
            "What if my issues are urgent?",
            "Urgent cases should follow a priority escalation structure defined during setup.",
          ],
          [
            "What if I prefer email over live chat?",
            "Support workflows can be adapted to the channels your business already uses.",
          ],
          [
            "How do we get started?",
            "The first step is a call to review your support needs, team structure, and customer communication flow.",
          ],
        ].map(([q, a]) => (
          <details
            key={q}
            className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-6 shadow-sm"
          >
            <summary className="cursor-pointer list-none text-lg font-medium text-slate-900">
              {q}
            </summary>
            <p className="mt-4 leading-7 text-slate-600">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}