import Link from 'next/link';import Image from 'next/image';import {cities,inr} from '@/lib/cities';import Planner from '@/components/Planner';import Currency from '@/components/Currency';import {CityGrid,Checklist} from '@/components/Chrome';import Updates from '@/components/Updates';

export default function Home(){const agra=cities.find(c=>c.slug==='agra')!;
 return <div className="wrap">
 <div className="hero"><div><h1>Travel far. Spend like you mean it.</h1>
 <p className="lede">Budget first planning for India and the world. Estimated per day costs, day by day itineraries, live currency rates, and the solo traveller problems solved before they happen.</p>
 <p><a className="btn" href="#planner">Make my itinerary</a><a className="btn ghost" href="#cities">Browse cities</a></p></div>
 <div className="heroimg" data-parallax="0.045"><Image src={agra.img} alt="Taj Mahal, Agra at sunrise" width={1200} height={800} priority/><div className="stub"><span>Agra, 2 days, budget</span><b>{inr(agra.perDay*2)}</b><span>stay, food, travel, sights</span></div></div></div>

 <section id="start"><h2>Start here</h2><p className="sub">Three clear paths. Pick one, everything else is one tap away.</p><div className="paths">
 <a className="path" href="#cities"><span className="meta">1 · Know the cost</span><b>Pick a city, see the total</b><span>Per day cost and 2, 3 and 5 day totals on every city page, budget and luxury side by side.</span><span className="go">Browse cities</span></a>
 <a className="path" href="#planner"><span className="meta">2 · Make the plan</span><b>Day by day itinerary</b><span>Morning, afternoon and evening for every day, with stay, food and how to reach. Copy or download it.</span><span className="go">Make my itinerary</span></a>
 <a className="path" href="#updates"><span className="meta">3 · Before you book</span><b>Currency and latest updates</b><span>Live currency rates and official travel advice, synced daily, so old rules do not catch you.</span><span className="go">Check updates</span></a>
 </div></section>

 <section id="cities"><h2>Cities, with estimated costs</h2><p className="sub">Four Indian and eight international cities to start, each with an estimated per day budget that includes stay, food, local travel and sights. Luxury prices sit next to budget ones, so the upgrade is a choice, not a surprise.</p><CityGrid cities={cities}/></section>

 <section id="itinerary"><h2>Itinerary maker</h2><p className="sub">Pick a city, days and style. The plan and the money update together, then copy it or download it for the road.</p><Planner/></section>

 <section id="currency"><h2>Currency, updated daily</h2><p className="sub">Rates load live every day. If the rate service is unreachable, saved rates show with a clear note, never silently.</p><Currency/></section>

 <section id="solo"><div className="cols"><div><h2>Solo, sorted</h2><p className="sub">The problems solo travellers actually hit: single room pricing, eating alone, money backup, safety after dark, and meeting people without forcing it. Hostels with group dinners, app cabs over bargaining, two money backups, first night always booked.</p></div><Checklist/></div></section>

 <section id="scams"><h2>Scam alerts</h2><p className="sub">The five that catch budget travellers most, city by city.</p>
 <table><thead><tr><th>Where</th><th>Watch for</th></tr></thead><tbody>{cities.filter(c=>['agra','bangkok','goa','hanoi','bali'].includes(c.slug)).map(c=><tr key={c.slug}><td><Link href={`/cities/${c.slug}`}>{c.name}, {c.country}</Link></td><td>{c.scam}</td></tr>)}</tbody></table></section>

 <section id="updates"><h2>Local updates, synced daily</h2><p className="sub">The latest official travel advice change for every country on this site, pulled fresh once a day. New rule, changed fee, outdated info removed at the source.</p><Updates/></section>

 <section><h2>Luxury, when you want it</h2><p className="sub">Budget is the focus, not a cage. Every city page shows the luxury per day next to the budget one, heritage hotels, private transfers and the splurge worth paying for, priced before you commit.</p>
 <p><a className="btn" href="#cities">See luxury prices</a></p></section>
 </div>}
