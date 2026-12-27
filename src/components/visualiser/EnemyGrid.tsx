/** Column 3 of the visualiser stage: Battle Stats header and enemy deployment grid */
export function EnemyGrid() {
  return (
    <section className="flex flex-col gap-5">
      <header className="border-usi-cyan bg-usi-panel flex h-[88px] items-center justify-center border px-4">
        <span className="text-usi-cyan text-lg font-semibold">
          Battle Stats
        </span>
      </header>
      <div className="border-usi-cyan/40 bg-usi-bg flex flex-1 items-center justify-center border p-4">
        <span className="text-sm text-slate-400">Enemy Side</span>
      </div>
    </section>
  );
}
