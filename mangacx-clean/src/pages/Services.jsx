export default function Services() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
            The mechanism
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Mangacx Support Engine gives you a managed support workflow, not
            just extra hands.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            We combine intake structure, issue triage, escalation routing,
            and customer communication into one coordinated support system so
            requests are handled with less confusion and better consistency.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            "Dedicated intake workflow",
            "Issue triage and priority handling",
            "Billing + technical escalation path",
            "Structured customer communication",
          ].map((item) => (
            <div
              key={item}
              className="rounded-[2rem] border border-slate-200 bg-slate-50/90 p-6 shadow-sm"
            >
              <div className="mb-4 h-11 w-11 rounded-2xl bg-emerald-100" />
              <h3 className="text-xl font-semibold text-slate-900">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            A simple path from first call to active support operations
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            [
              "1. Book a call",
              "We review your current support load, channels, and pain points.",
            ],
            [
              "2. Map the workflow",
              "We define triage, escalation rules, and communication flow.",
            ],
            [
              "3. Launch support handling",
              "We begin managing requests with a structured process.",
            ],
            [
              "4. Review and optimize",
              "We refine handling quality, routing, and customer experience.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-200/40"
            >
              <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50/80 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
              Why teams choose Mangacx
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Built to reduce friction, increase clarity, and make support
              easier to manage.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              [
                "Clearer operations",
                "Requests are handled through a defined process instead of ad-hoc reply chains.",
              ],
              [
                "Lower customer frustration",
                "Support stays consistent across multiple channels and issue types.",
              ],
              [
                "Less internal pressure",
                "Your team avoids carrying every support burden alone.",
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-200/40"
              >
                <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-lg shadow-slate-200/40">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
              Risk reduction
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              A low-friction way to improve support handling
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              We start with a structured review of your support needs, define
              a clear workflow, and align expectations early so you know how
              requests will be handled from day one.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-lg shadow-slate-200/40">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
              Availability
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Limited onboarding capacity
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              To keep implementation quality high, Mangacx only takes on a
              limited number of new support setups within each onboarding
              cycle.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}