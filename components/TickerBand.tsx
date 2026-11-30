import { Marquee } from "./Marquee";

/**
 * Full-width gold emoji ticker band — the signature strip from the live site
 * (#E8B84B background, dark uppercase items, slow linear marquee).
 */
export function TickerBand({
  items,
  duration = 32,
  className = "",
}: {
  items: string[];
  duration?: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={`overflow-hidden bg-[#E8B84B] py-4 ${className}`}>
      <Marquee duration={duration} gap={28} className="px-4">
        {items.map((item) => (
          <span
            key={item}
            className="flex shrink-0 items-center text-xs font-black uppercase tracking-widest text-gray-900 sm:text-sm"
          >
            {item}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
