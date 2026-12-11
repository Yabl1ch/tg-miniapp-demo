import { useEffect, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  formatter: (val: number) => string;
  className?: string;
}

export function AnimatedNumber({ value, formatter, className }: AnimatedNumberProps) {
  const motionValue = useMotionValue(value);
  const springValue = useSpring(motionValue, {
    stiffness: 240,
    damping: 26,
    mass: 0.7,
  });

  const [display, setDisplay] = useState<string>(() => formatter(value));

  useEffect(() => {
    motionValue.set(value);
  }, [motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplay(formatter(latest));
    });
    return () => unsubscribe();
  }, [springValue, formatter]);

  return <span className={className}>{display}</span>;
}
