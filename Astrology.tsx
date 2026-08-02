import React,{useState} from "react";
import { signs, compatibility } from "../data/astrology";
export default function Astrology(){
 const [a,setA]=useState(signs[2].key),[b,setB]=useState(signs[6].key);
 const sa=signs.find(x=>x.key===a)!, sb=signs.find(x=>x.key===b)!, c=compatibility(sa,sb);
 return <section className="section"><div className="eyebrow">ASTROLOGY LAB</div><h2>Explore the zodiac</h2><p className="muted">Traditional astrology content for entertainment and cultural exploration. It is not a scientific method for predicting personality or compatibility.</p>
 <div className="sign-grid">{signs.map(s=><article className="sign-card" key={s.key}><div className="symbol">{s.symbol}</div><h3>{s.ar} <small>{s.name}</small></h3><p>{s.dates}</p><span>{s.element} · {s.modality}</span></article>)}</div>
 <div className="compat"><h3>Compatibility Lab</h3><div className="selects"><select value={a} onChange={e=>setA(e.target.value)}>{signs.map(s=><option value={s.key} key={s.key}>{s.ar} — {s.name}</option>)}</select><span>×</span><select value={b} onChange={e=>setB(e.target.value)}>{signs.map(s=><option value={s.key} key={s.key}>{s.ar} — {s.name}</option>)}</select></div><div className="score-cards">{Object.entries(c).map(([k,v])=><div key={k}><b>{v}%</b><span>{k}</span></div>)}</div></div>
 </section>
}