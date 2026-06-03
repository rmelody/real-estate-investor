export const metadata = {
  title: "Get Started",
  description: "Join Propwise to analyze investments and grow your portfolio",
};

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-muted/40 to-background" />
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-4 py-20 text-center">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-primary-foreground shadow-lg">
          P
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Real estate investing,
          <br />
          <span className="text-primary">made intelligent.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
          Propwise helps you analyze deals, track your pipeline, and build a
          stronger portfolio — all in one place.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="/sign-in"
            className="rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground shadow hover:bg-primary/90"
          >
            Sign in
          </a>
          <a
            href="/sign-up"
            className="rounded-lg border bg-background px-6 py-3 font-medium hover:bg-muted transition-colors"
          >
            Create account
          </a>
          <a
            href="/properties"
            className="rounded-lg px-6 py-3 font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Browse properties
          </a>
        </div>

        <div className="mt-20 grid gap-4 text-left sm:grid-cols-3">
          <div className="rounded-xl border bg-card p-5 shadow-sm">
            <p className="font-semibold">Deal Analysis</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Evaluate cap rate, cash-on-cash, and NOI in seconds.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-5 shadow-sm">
            <p className="font-semibold">Pipeline Management</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Track leads from sourcing to closing.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-5 shadow-sm">
            <p className="font-semibold">Portfolio Tracking</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Monitor equity, cash flow, and net worth over time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
