import React from "react";
import { Dimension } from "../types";
const labels:Record<Dimension,string>={openness:"O",conscientiousness:"C",extraversion:"E",agreeableness:"A",emotionalStability:"S"};
export default function Radar({traits}:{traits:Record<Dimension,number>}){
 const dims=Object.keys(traits) as Dimension[]; const pts=(r:number)=>dims.map((d,i)=>{const a=-Math.PI/2+i*Math.PI*2/dims.length;const v=r*(traits[d]/100);return `${100+Math.cos(a)*v},${100+Math.sin(a)*v}`}).join(" ");
 return <div className="radar-wrap"><svg viewBox="0 0 200 200" role="img" aria-label="Five factor personality profile">
  {[25,50,75,100].map(r=><polygon key={r} points={pts(r)} fill="none" stroke="currentColor" opacity=".12"/>)}
  {dims.map((d,i)=>{const a=-Math.PI/2+i*Math.PI*2/dims.length;return <g key={d}><line x1="100" y1="100" x2={100+Math.cos(a)*100} y2={100+Math.sin(a)*100} stroke="currentColor" opacity=".1"/><text x={100+Math.cos(a)*116} y={104+Math.sin(a)*116} textAnchor="middle" className="radar-label">{labels[d]}</text></g>})}
  <polygon points={pts(100)} fill="rgba(159,140,255,.16)" stroke="var(--accent)" strokeWidth="2"/>
  {dims.map((d,i)=>{const a=-Math.PI/2+i*Math.PI*2/dims.length;const v=traits[d];return <circle key={d} cx={100+Math.cos(a)*v} cy={100+Math.sin(a)*v} r="3.5" fill="var(--accent2)"/>})}
 </svg></div>
}
