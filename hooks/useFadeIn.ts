'use client';

import { useIntersection, useReducedMotion } from '@mantine/hooks';
import { useEffect, useState } from 'react';

export function useFadeIn(threshold = 0.15) {
  const reducedMotion = useReducedMotion();
  const { ref, entry } = useIntersection({ threshold });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (entry?.isIntersecting) setVisible(true);
  }, [entry]);

  const style = reducedMotion
    ? {}
    : {
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      };

  return { ref, style };
}
