export default function Marquee({ children, direction = 'left' }: { children: React.ReactNode; direction?: 'left' | 'right' }) {
  const items = children;
  return (
    <div className="overflow-hidden py-4 border-y border-white/5">
      <div className={`marquee-track ${direction === 'right' ? 'flex-row-reverse' : ''}`} style={{ animationDirection: direction === 'right' ? 'reverse' : 'normal' }}>
        <div className="flex items-center gap-8 pr-8 whitespace-nowrap">
          {items}
        </div>
        <div className="flex items-center gap-8 pr-8 whitespace-nowrap" aria-hidden="true">
          {items}
        </div>
      </div>
    </div>
  );
}
