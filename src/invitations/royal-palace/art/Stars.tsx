/** Integer hashing gives the same "random" sky on the server and in every browser. */
const scatter = (n: number, salt: number) => (((n * salt) >>> 0) % 1000) / 10;

export const Stars = ({ count = 40 }: { count?: number }) => (
  <div className="rp-stars" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <i
        key={i}
        style={{
          left: `${scatter(i + 3, 2654435761)}%`,
          top: `${scatter(i + 11, 1597334677)}%`,
          animationDelay: `${(i % 9) * 0.45}s`,
          scale: `${0.5 + (i % 4) * 0.28}`,
        }}
      />
    ))}
  </div>
);
