interface AvatarProps {
  seed: string;
  size?: number;
  className?: string;
}

const PALETTE = ['#ff85b3', '#bf97ff', '#af6dba', '#ff6f91', '#c78fce', '#f7a8c4'];

function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function Avatar({ seed, size = 40, className = '' }: AvatarProps) {
  const h = hash(seed);
  const bg = PALETTE[h % PALETTE.length];
  const bg2 = PALETTE[(h + 2) % PALETTE.length];
  const initial = (seed.trim()[0] || '?').toUpperCase();
  return (
    <div
      className={`rounded-full flex items-center justify-center font-medium text-white shadow-soft shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${bg}, ${bg2})`,
        fontSize: size * 0.42,
      }}
      aria-hidden
    >
      {initial}
    </div>
  );
}
