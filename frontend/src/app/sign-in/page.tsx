import { redirect } from "next/navigation";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-md space-y-6 rounded-xl border bg-card p-8 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to your Propwise account
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            redirect("/dashboard");
          }}
          className="space-y-4"
        >
          <input
            type="email"
            placeholder="you@example.com"
            required
            className="w-full rounded-md border bg-background px-3 py-2 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full rounded-md border bg-background px-3 py-2 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            className="w-full rounded-md bg-primary py-2 font-medium text-primary-foreground hover:bg-primary/90"
          >
            Sign in
          </button>
        </form>
        <p className="text-center text-sm text-muted-foreground">
          Don’t have an account? <a href="/sign-up" className="text-primary underline">Create one</a>
        </p>
      </div>
    </div>
  );
}
