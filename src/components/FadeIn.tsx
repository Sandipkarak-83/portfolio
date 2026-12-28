import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

type AllowedTag = 'div' | 'nav' | 'header' | 'section' | 'p' | 'h1' | 'h2' | 'h3' | 'span';

type DynamicMotionComponent = React.ComponentType<HTMLMotionProps<'div'>>;

// Cache motion.create() instances per HTML tag so React preserves element identity across renders
const motionTagCache = new Map<AllowedTag, DynamicMotionComponent>();

function getMotionComponent(tag: AllowedTag): DynamicMotionComponent {
  let cached = motionTagCache.get(tag);
  if (!cached) {
    cached = motion.create(tag) as unknown as DynamicMotionComponent;
    motionTagCache.set(tag, cached);
  }
  return cached;
}

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: AllowedTag;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
}) => {
  const MotionComponent = getMotionComponent(as);

  return (
    <MotionComponent
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
};
