export default function HelpCenter() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
            The problem
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Most teams do not struggle because they lack effort. They struggle
            because support gets messy fast.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            [
              "Slow replies",
              "Customers wait too long because issues are not routed clearly.",
            ],
            [
              "Repeated tickets",
              "The same requests keep coming back without a consistent process.",
            ],
            [
              "Escalation confusion",
              "Urgent technical or billing issues get delayed between teams.",
            ],
            [
              "Frustrated customers",
              "Inconsistent communication creates friction and weakens trust.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-200/40 backdrop-blur"
            >
              <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/60 py-20 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6">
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
        </div>
      </section>
    </>
  )
}