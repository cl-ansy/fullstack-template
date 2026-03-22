export function Settings() {
  return (
    <div className="mx-auto max-w-lg space-y-8">
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>

      <section className="rounded-lg border border-border bg-surface p-6">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-text-secondary">
          Plan
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Free</p>
            <p className="text-sm text-text-secondary">
              0 of 10 items
            </p>
          </div>
          <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover">
            Upgrade to Pro
          </button>
        </div>
      </section>

      <section className="rounded-lg border border-border bg-surface p-6">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-text-secondary">
          Account
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Email</span>
            <span>user@example.com</span>
          </div>
          <div className="pt-2">
            <button className="text-sm font-medium text-danger hover:underline">
              Sign out
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
