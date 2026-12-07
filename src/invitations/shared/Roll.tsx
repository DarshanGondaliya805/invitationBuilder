/** A number whose digits roll to their new value like a mechanical counter. */
export const Roll = ({ value, className = '' }: { value: string; className?: string }) => (
  <span className={`x-roll ${className}`}>
    <span className="x-roll-said">{value}</span>
    {[...value].map((digit, i) => (
      <span key={value.length - i} className="x-roll-slot" aria-hidden="true">
        <span className="x-roll-strip" style={{ transform: `translateY(${-Number(digit) * 10}%)` }}>
          {Array.from({ length: 10 }, (_, n) => (
            <i key={n}>{n}</i>
          ))}
        </span>
      </span>
    ))}
  </span>
);
