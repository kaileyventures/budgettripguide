'use client';
import Image, { type ImageProps } from 'next/image';
import { useEffect, useState } from 'react';

export const FALLBACK_IMG = '/fallback.jpg'; // local copy, loads even if a photo host is down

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
