import { Answer, Analysis, Dimension, Insight, Question } from "../types";

export const dimensions:Dimension[] = ["openness","conscientiousness","extraversion","agreeableness","emotionalStability"];

export function score(questions:Question[], answers:Answer[]):Analysis {
  const sums:Record<Dimension,number> = {openness:0,conscientiousness:0,extraversion:0,agreeableness:0,emotionalStability:0};
  const weights:Record<Dimension,number> = {...sums};
  const map = new Map(answers.map(a=>[a.questionId,a]));
  for(const q of questions){
    const a=map.get(q.id); if(!a) continue;
    const v=q.reverse ? 6-a.value : a.value;
    for(const d of dimensions){
      const w=q.dimensionWeights[d]??0;
      sums[d]+=v*w; weights[d]+=5*w;
    }
  }
  const traits = Object.fromEntries(dimensions.map(d=>[d, Math.round((sums[d]/Math.max(weights[d],1))*100)])) as Record<Dimension,number>;
  const answered=answers.length;
  const consistency = consistencyScore(questions,answers);
  const dataQuality = Math.round(Math.min(100, (answered/questions.length)*100));
  const confidence = Math.round((Math.min(100,dataQuality)*.55 + consistency*.45));
  const strengths:string[]=[];
  const challenges:string[]=[];
  for(const d of dimensions){
    if(traits[d]>=72) strengths.push(label(d));
    if(traits[d]<=42) challenges.push(label(d));
  }
  const blindSpots = makeInsights(traits,answers,questions);
  const contradictions = findContradictions(questions,answers);
  return {
    traits,
    strengths: strengths.length?strengths:["Balanced profile; no single dimension dominates."],
    challenges: challenges.length?challenges:["No major low-scoring dimension detected in this sample."],
    communication: traits.extraversion>=65 ? "You may communicate best through active exchange, visible feedback and discussion." : "You may prefer thoughtful, lower-pressure communication with time to process.",
    decisionMaking: traits.openness>=65 && traits.conscientiousness>=60 ? "You may combine exploration with structured evaluation." : traits.conscientiousness>=70 ? "You may favor deliberate, criteria-based decisions." : "You may lean more on context, intuition and immediate feedback.",
    stress: traits.emotionalStability>=68 ? "Your responses suggest relatively strong emotional regulation under pressure." : "Your responses suggest that uncertainty or setbacks may require more deliberate recovery strategies.",
    work: traits.conscientiousness>=70 ? "Structured goals, clear ownership and measurable progress may suit you." : traits.openness>=70 ? "Variety, autonomy and experimentation may help maintain engagement." : "A flexible environment with clear priorities may work well.",
    social: traits.extraversion>=65 ? "You may gain energy from interaction and active group participation." : "You may prefer selective, meaningful interaction and protected recovery time.",
    relationships: traits.agreeableness>=70 ? "You may prioritize empathy, cooperation and relational repair." : "You may place greater weight on directness, boundaries and independent judgment.",
    motivation: traits.openness>=65 ? "Learning and novelty may be strong motivators." : traits.conscientiousness>=70 ? "Achievement, progress and competence may be strong motivators." : "Meaningful connection and supportive environments may be important motivators.",
    blindSpots, contradictions, confidence, dataQuality, answered
  };
}
function label(d:Dimension){
  return ({openness:"Openness & curiosity",conscientiousness:"Conscientiousness & reliability",extraversion:"Extraversion & social energy",agreeableness:"Agreeableness & cooperation",emotionalStability:"Emotional stability & resilience"} as any)[d];
}
export function consistencyScore(qs:Question[],as:Answer[]){
  const map=new Map(as.map(a=>[a.questionId,a.value]));
  const pairs=[["o1","o2"],["c1","c4"],["e1","e4"],["a1","a4"],["s1","s2"],["s3","s10"]];
  let score=100, n=0;
  for(const [x,y] of pairs){
    if(map.has(x)&&map.has(y)){ n++; const a=map.get(x)!; const b=map.get(y)!; if(Math.abs(a-b)>=3) score-=10; }
  }
  return n ? Math.max(0,score) : 70;
}
function makeInsights(traits:Record<Dimension,number>,answers:Answer[],qs:Question[]):Insight[]{
  const out:Insight[]=[];
  if(traits.conscientiousness>=70 && traits.openness>=70) out.push({
    title:"Structured curiosity",
    text:"You may be more comfortable with experimentation when it can be turned into a workable system.",
    evidence:["High openness signal","High conscientiousness signal"],confidence:76,
    alternative:"The pattern could reflect your current environment rather than a stable trait.",reflection:"When does structure help your creativity, and when does it constrain it?"
  });
  if(traits.agreeableness>=72 && traits.emotionalStability<50) out.push({
    title:"Care can become emotional load",
    text:"You may be attentive to other people while also being more affected by interpersonal tension.",
    evidence:["High cooperation signal","Lower emotional-stability signal"],confidence:71,
    alternative:"Recent relationship stress may temporarily influence responses.",reflection:"Which situations make you responsible for feelings that are not yours?"
  });
  if(traits.extraversion<45 && traits.openness>=70) out.push({
    title:"Quiet exploration",
    text:"You may seek novelty and ideas without needing a highly social setting to enjoy them.",
    evidence:["High openness signal","Lower social-energy signal"],confidence:74,
    alternative:"Your answers may reflect a preference for selective rather than low social contact.",reflection:"Where do you explore freely without an audience?"
  });
  if(!out.length) out.push({
    title:"Your pattern is context-sensitive",
    text:"No single high-confidence blind-spot hypothesis dominates this sample; your behavior may vary meaningfully by context.",
    evidence:["No dominant cross-trait pattern"],confidence:64,
    alternative:"A longer assessment may reveal stronger facets.",reflection:"Which parts of yourself change most across people or environments?"
  });
  return out;
}
function findContradictions(qs:Question[],as:Answer[]):Insight[]{
  const map=new Map(as.map(a=>[a.questionId,a.value]));
  const pairs=[["o1","o2"],["c1","c4"],["e1","e4"],["a1","a4"],["s1","s2"]];
  const out:Insight[]=[];
  for(const [x,y] of pairs){
    const a=map.get(x),b=map.get(y);
    if(a!==undefined&&b!==undefined&&Math.abs(a-b)>=3){
      out.push({title:"Context-dependent preference",text:"There is a noticeable difference between two answers that probe related tendencies. This is not evidence of dishonesty; context, wording or competing values may explain it.",evidence:[x,y],confidence:68,alternative:"Different situations may genuinely produce different behavior.",reflection:"What changes between the situations represented by these questions?"});
    }
  }
  return out;
}