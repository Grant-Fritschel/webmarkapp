export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-sm bg-bg px-md py-lg text-center">
      <div className="rounded-lg bg-white px-lg py-xl shadow-card">
        <h1 className="text-3xl font-bold text-primary">Webmark Builder</h1>
        <p className="mt-sm max-w-md text-base text-slate-600">
          Platform scaffolding in progress. Check /health for service status.
        </p>
      </div>
    </main>
  );
}
