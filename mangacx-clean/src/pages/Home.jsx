export default function Home() {
  return (
    <section id="home" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-emerald-200 bg-white/70 px-4 py-1.5 text-sm text-emerald-700">
            Customer support operations
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-slate-900 md:text-6xl">
            Give your customers fast, structured support without building an
            internal support operation from scratch.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Mangacx helps growing businesses handle support requests,
            billing questions, escalations, and customer communication with
            a managed workflow designed for speed, clarity, and consistency.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Book a Call
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-600">
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2">
              Structured ticket workflows
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2">
              Multichannel support handling
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-4 py-2">
              Clear escalation paths
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-xl shadow-slate-200/60 backdrop-blur">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Offer overview</p>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Mangacx Support Engine
                </h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                Managed
              </span>
            </div>

            <div className="space-y-4">
              {[
                [
                  "Triage and routing",
                  "We organize incoming issues and route them clearly.",
                ],
                [
                  "Escalation structure",
                  "Urgent and complex cases follow a defined path.",
                ],
                [
                  "Customer communication",
                  "Replies stay consistent, calm, and professional.",
                ],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-medium text-slate-900">{label}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Best for</p>
                <p className="mt-1 font-medium text-slate-900">
                  Growing teams with rising support demand
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Outcome</p>
                <p className="mt-1 font-medium text-slate-900">
                  Faster handling and clearer customer experience
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}