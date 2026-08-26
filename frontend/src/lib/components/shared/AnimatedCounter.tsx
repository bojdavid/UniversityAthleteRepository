import * as React from 'react';

export interface AnimatedCounterProps {
  end: number;
  duration?: number;
  separator?: string;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  duration = 2000,
  separator = ',',
  prefix = '',
  suffix = '',
  className,
}) => {
  const [count, setCount] = React.useState(0);
  const elementRef = React.useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = React.useRef(false);

  React.useEffect(() => {
    if (hasAnimatedRef.current) return;

    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          observer.disconnect();

          let startTime: number | null = null;
          const startValue = 0;
          const targetValue = end;

          if (targetValue <= 0) {
            setCount(0);
            return;
          }

          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            
            // Ease-out cubic: smooth deceleration towards the target
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            const currentCount = Math.floor(startValue + (targetValue - startValue) * easeOutProgress);
            
            setCount(currentCount);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(targetValue);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [end, duration]);

  // Format with thousand separator
  const formattedCount = React.useMemo(() => {
    return count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  }, [count, separator]);

  return (
    <span ref={elementRef} className={className}>
      {prefix}{formattedCount}{suffix}
    </span>
  );
};
