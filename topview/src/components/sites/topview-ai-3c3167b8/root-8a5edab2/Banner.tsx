export function Banner() {
  return (
    <div className="border-b border-[hsl(220_14%_20%)] bg-[hsl(0_0%_4%)]">
      <a
        href="#"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-2.5 text-center text-sm"
      >
        <span className="font-medium text-white">Cheapest Seedance 2.5</span>
        <span className="animate-[shimmer_4s_linear_infinite] bg-gradient-to-r from-[hsl(263_70%_58%)] via-[hsl(190_95%_50%)] to-[hsl(263_70%_58%)] bg-[length:200%_auto] bg-clip-text font-semibold text-transparent">
          $0.12/sec at 720p
        </span>
        <span className="text-white/60">plus 60 days of Unlimited</span>
      </a>
    </div>
  );
}
