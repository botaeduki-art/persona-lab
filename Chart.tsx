import React from "react";
import { Dimension } from "../types";
const labels:any={openness:"Openness",conscientiousness:"Conscientiousness",extraversion:"Extraversion",agreeableness:"Agreeableness",emotionalStability:"Emotional Stability"};
export default function TraitBars({traits}:{traits:Record<Dimension,number>}){
 return <div className="trait-grid">{Object.entries(traits).map(([k,v])=><div className="trait" key={k}><div className="trait-head"><span>{labels[k]}</span><b>{v}%</b></div><div className="bar"><i style={{width:`${v}%`}}/></div></div>)}</div>;
}
