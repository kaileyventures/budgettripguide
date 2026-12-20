'use client';
import Image, { type ImageProps } from 'next/image';
import { useEffect, useState } from 'react';

import fallbackImg from '../assets/fallback.jpg';

// Imported, not in public/: the Pages build does not copy public/ to the
// live site, so /fallback.jpg 404s there. A static import lands in
// _next/static, which the build does copy.
export const FALLBACK_IMG = fallbackImg.src;

export default function SafeImage(props: ImageProps) {
  // 0 = Next optimizer, 1 = direct photo URL, 2 = local fallback.
  const [stage, setStage] = useState(0);
  useEffect(() => setStage(0), [props.src]);
  const src = stage === 2 ? FALLBACK_IMG : props.src;
  return (
    <Image
      {...props}
      src={src}
      unoptimized={stage > 0 || props.unoptimized}
      onError={() => setStage((s) => Math.min(2, s + 1))}
    />
  );
}
