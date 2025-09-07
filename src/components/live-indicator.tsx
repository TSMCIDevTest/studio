export function LiveIndicator() {
  return (
    <div className="flex items-center gap-1.5 text-xs font-semibold text-red-500">
      <div className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
      </div>
      LIVE
    </div>
  );
}
