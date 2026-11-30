interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZES: Record<NonNullable<LogoProps['size']>, { box: string; main: string; sub: string }> = {
  sm: { box: 'h-9', main: 'text-lg', sub: 'text-[9px]' },
  md: { box: 'h-12', main: 'text-2xl', sub: 'text-[10px]' },
  lg: { box: 'h-16', main: 'text-3xl', sub: 'text-xs' },
  xl: { box: 'h-24', main: 'text-5xl sm:text-6xl', sub: 'text-sm' },
};

export function Logo({ size = 'md', className = '' }: LogoProps) {
  const s = SIZES[size];
  return (
    <div className={`flex flex-col items-center leading-none ${className}`}>
      <div className={`flex items-center gap-2 ${s.box}`}>
        <span className={`font-display italic font-medium tracking-[0.15em] ${s.main}`}>
          I'M
        </span>
        <span className={`font-display font-semibold tracking-[0.18em] gradient-text ${s.main}`}>
          ICONIC
        </span>
      </div>
      <span className={`uppercase tracking-[0.35em] text-mauve-400 mt-1 ${s.sub}`}>
        Be Yourself · Be Iconic
      </span>
    </div>
  );
}
