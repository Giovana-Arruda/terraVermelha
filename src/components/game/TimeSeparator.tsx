interface TimeSeparatorProps {
  dateLine: string;
  clock: string;
  weather: string;
}

export const TimeSeparator = ({ dateLine, clock, weather }: TimeSeparatorProps) => (
  <div className="flex select-none items-center justify-center gap-3 px-6 py-4">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
    <span className="flex items-center gap-2 rounded-[2px] border border-border bg-background px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
      {dateLine} • {clock} • {weather}
    </span>
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
  </div>
);
