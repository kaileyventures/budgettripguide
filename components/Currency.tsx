'use client';
import {useEffect,useState} from 'react';
import Select from '@/components/Select';
const fallback:Record<string,number>={INR:1,THB:0.42,VND:0.0034,IDR:0.0053,NPR:0.62,AED:0.044,SGD:0.015,MYR:0.047,LKR:0.26,USD:0.011,EUR:0.010};
export default function Currency(){
 const [rates,setRates]=useState(fallback);const [live,setLive]=useState(false);const [amt,setAmt]=useState(1000);const [from,setFrom]=useState('INR');const [to,setTo]=useState('THB');
 useEffect(()=>{fetch('https://open.er-api.com/v6/latest/INR').then(r=>r.json()).then(d=>{if(d?.rates){setRates({...fallback,...d.rates});setLive(true)}}).catch(()=>{})},[]);
 const out=amt*(rates[to]/rates[from]);
 return <div className="panel">
  <div className="form" style={{gridTemplateColumns:'1fr 1fr auto 1fr'}}>
   <div><label htmlFor="amt">Amount</label><input id="amt" type="number" value={amt} onChange={e=>setAmt(+e.target.value||0)}/></div>
   <div><label htmlFor="from">From</label><Select id="from" value={from} onChange={setFrom} ariaLabel="From currency" options={Object.keys(fallback).map(c=>({value:c,label:c}))}/></div>
   <div><label>&nbsp;</label><button className="btn ghost" style={{margin:0}} onClick={()=>{setFrom(to);setTo(from)}}>Swap</button></div>
   <div><label htmlFor="to">To</label><Select id="to" value={to} onChange={setTo} ariaLabel="To currency" options={Object.keys(fallback).map(c=>({value:c,label:c}))}/></div>
  </div>
  <div className="total"><div><b>{out.toLocaleString('en-IN',{maximumFractionDigits:2})} {to}</b><span>{live?'Live rate, updated daily':'Saved rate, live rate could not load'}</span></div></div>
  <table><thead><tr><th>₹1,000 becomes</th><th>Where it goes furthest</th></tr></thead><tbody>
   {[['THB','Bangkok street food for two days'],['VND','Hanoi pho, coffee and a Grab ride'],['IDR','Bali warung meals and a scooter day'],['NPR','Kathmandu momos and a day of sights'],['LKR','Colombo train south plus lunch']].map(([c,w])=><tr key={c}><td>{(1000*rates[c]).toLocaleString('en-IN',{maximumFractionDigits:0})} {c}</td><td>{w}</td></tr>)}
  </tbody></table>
 </div>
}
