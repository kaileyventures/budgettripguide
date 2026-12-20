'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import SafeImage from '@/components/SafeImage';
import { inr } from '@/lib/cities';

type HeroCity = { slug: string; name: string; country: string; perDay: number; img: string };

export default function HeroRotator({ cities, total }: { cities: HeroCity[]; total: number }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const city = cities[active] ?? cities[0];

  useEffect(() => {
    if (paused || cities.length < 2) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % cities.length), 4200);
    return () => clearInterval(id);
  }, [paused, cities.length]);

  if (!city) return null;
  return (
    <div
      className="ticket"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Link href={`/cities/${city.slug}`} aria-label={`${city.name}, ${inr(city.perDay)} a day`}>
        <span className="ticket-photo">
          <span className="ph" data-parallax="0.035">
            {cities.map((c, i) => (
              <span key={c.slug} className={`hero-slide${i === active ? ' on' : ''}`} aria-hidden={i !== active}>
                <SafeImage
                  src={c.img}
                  alt={i === active ? `${c.name}, ${c.country}, budget trip at ${inr(c.perDay)} a day` : ''}
                  sizes="(max-width: 760px) 100vw, 42vw"
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  width={1080}
                  height={1440}
                  priority={i === 0}
                  loading="eager"
                />
              </span>
            ))}
          </span>
          <span className="stamp">{total} cities priced</span>
          <span className="hero-dots" aria-hidden="true">
            {cities.map((c, i) => <i key={c.slug} className={i === active ? 'on' : ''} />)}
          </span>
        </span>
        <span className="ticket-stub" key={city.slug}>
          <span><b>{city.name}</b>, {city.country}</span>
          <span>{inr(city.perDay)} a day</span>
        </span>
      </Link>
      <div className="hero-pick" role="group" aria-label="Hero city">
        {cities.map((c, i) => (
          <button
            key={c.slug}
            type="button"
            className={i === active ? 'on' : ''}
            aria-label={`Show ${c.name}`}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}
