import {Sparkles} from 'lucide-react';

interface TickerProps {
  items: string[];
}

/** Seamless scrolling announcement strip ("running line"). */
export function Ticker({items}: TickerProps) {
  if (items.length === 0) return null;

  const renderSet = (hidden: boolean) =>
    items.map((text, i) => (
      <li
        key={`${hidden ? 'b' : 'a'}-${i}`}
        aria-hidden={hidden || undefined}
        className="flex items-center gap-3 px-6 shrink-0 whitespace-nowrap"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#111C24]/60 shrink-0" aria-hidden="true" />
        <span>{text}</span>
      </li>
    ));

  return (
    <div
      className="ticker relative overflow-hidden bg-[#B08D57] text-[#111C24] border-b border-[#967645]"
      role="region"
      aria-label="Granada Luxury Okurcalar"
    >
      <ul className="ticker-track flex w-max py-2 text-xs sm:text-sm font-semibold tracking-wide">
        {renderSet(false)}
        {renderSet(true)}
      </ul>
      {/* soft fade at both edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#B08D57] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#B08D57] to-transparent" />
    </div>
  );
}
