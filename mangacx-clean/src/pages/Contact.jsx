export default function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-lg shadow-slate-200/40">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
            Book a Call
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            See whether Mangacx is the right fit for your support operation
          </h2>

          <form className="mt-8 grid gap-4">
            <input
              className="rounded-2xl border border-slate-300 px-4 py-3 outline-none"
              placeholder="Full Name"
            />
            <input
              className="rounded-2xl border border-slate-300 px-4 py-3 outline-none"
              placeholder="Work Email"
            />
            <input
              className="rounded-2xl border border-slate-300 px-4 py-3 outline-none"
              placeholder="Company"
            />
            <textarea
              className="min-h-[140px] rounded-2xl border border-slate-300 px-4 py-3 outline-none"
              placeholder="Tell us about your current support challenges"
            />
            <button className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-emerald-700">
              Book a Call
            </button>
          </form>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-lg shadow-slate-200/40">
          <h3 className="text-2xl font-semibold text-slate-900">
            What happens next
          </h3>
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm text-slate-500">Step 1</p>
              <p className="font-medium text-slate-900">
                We review your current support setup
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Step 2</p>
              <p className="font-medium text-slate-900">
                We identify workflow, routing, and escalation needs
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Step 3</p>
              <p className="font-medium text-slate-900">
                We outline the best next step for implementation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}