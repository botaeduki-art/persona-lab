import React from "react";
import { Answer, Question } from "../types";
export default function Questionnaire({question,index,total,onAnswer}:{question:Question;index:number;total:number;onAnswer:(a:Answer)=>void}){
 return <section className="question-card">
   <div className="eyebrow">{question.stage} · {index+1}/{total}</div>
   <div className="progress"><i style={{width:`${((index+1)/total)*100}%`}}/></div>
   <h2>{question.text}</h2>
   <div className="options">{question.options.map((o,i)=><button key={o} onClick={()=>onAnswer({questionId:question.id,value:i+1,option:o})}><span>{i+1}</span>{o}</button>)}</div>
 </section>
}