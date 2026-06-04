export const metadata = {
  title: "Sign Up",
  description: "Create a Propwise account to analyze investments.",
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-md space-y-6 rounded-xl border bg-card p-8 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold">Create account</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Join Propwise to track investments and analyze deals.
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // In a production app, use Clerk sign-up flow.
            window.location.href = "/dashboard";
          }}
          className="space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              name="first-name"
              placeholder="First name"
              required
              className="w-full rounded-md border bg-background px-3 py-2 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              type="text"
              name="last-name"
              placeholder="Last name"
              required
              className="w-full rounded-md border bg-background px-3 py-2 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            required
            className="w-full rounded-md border bg-background px-3 py-2 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className="w-full rounded-md border bg-background px-3 py-2 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            className="w-full rounded-md bg-primary py-2 font-medium text-primary-foreground hover:bg-primary/90"
          >
            Create account
          </button>
        </form>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <a href="/sign-in" className="text-primary underline">Sign in</a>
        </p>
      </div>
    </div>
  );
}
