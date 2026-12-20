'use client';
import Link from 'next/link';import Image from 'next/image';import {useEffect,useState} from 'react';
export function Header(){const [dark,setDark]=useState(false);
 useEffect(()=>{const t=localStorage.getItem('btg-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;setDark(t==='dark')},[]);
 const flip=()=>{const t=dark?'light':'dark';document.documentElement.dataset.theme=t;localStorage.setItem('btg-theme',t);setDark(!dark)};
 return <header><div className="wrap nav"><Link className="brand" href="/">Budget<b>Trip</b>Guide</Link>
 <nav><Link href="/#cities">Cities</Link><Link href="/#planner">Itinerary</Link><Link href="/#currency">Currency</Link><Link href="/#solo">Solo travel</Link><Link href="/#updates">Updates</Link></nav>
 <button className="toggle" onClick={flip} aria-label="Toggle theme">{dark?'Light':'Dark'}</button></div></header>}
export function CityGrid({cities}:{cities:any[]}){
 const [f,setF]=useState('All');const list=cities.filter(c=>f==='All'||c.region===f||(f==='Luxury'&&c.luxuryPerDay>12000));
 return <><div className="filters">{['All','India','International','Luxury'].map(x=><button key={x} className={f===x?'on':''} onClick={()=>setF(x)}>{x}</button>)}</div>
 <div className="grid">{list.map(c=><article className="card" key={c.slug}><Link href={`/cities/${c.slug}`}><Image src={c.img} alt={`${c.name}, ${c.country}`} width={800} height={520} loading="lazy"/><div className="pad"><h3>{c.name}</h3><div className="meta">{c.country} · Best {c.best}</div><p>{c.blurb}</p><div className="price"><b>₹{c.perDay.toLocaleString('en-IN')}</b> per day · 3 days ₹{(c.perDay*3).toLocaleString('en-IN')}</div></div></Link></article>)}</div></>}
export function Checklist(){const items=['Passport and visa copies saved offline','Emergency contact shared with family','Two money backups, card plus cash','Offline maps downloaded','First night stay booked','Local SIM or eSIM plan ready','Travel insurance details in phone'];
 const [done,setDone]=useState<boolean[]>(Array(items.length).fill(false));const n=done.filter(Boolean).length;
 return <div><div className="meta">{n} of {items.length} ready</div><div className="bar"><i style={{transform:`scaleX(${n/items.length})`}}/></div>
 <div className="check">{items.map((x,i)=><label key={x}><input type="checkbox" checked={done[i]} onChange={()=>setDone(done.map((d,j)=>j===i?!d:d))}/>{x}</label>)}</div></div>}
