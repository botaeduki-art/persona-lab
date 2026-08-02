export interface Sign {
  key:string; name:string; ar:string; symbol:string; dates:string; element:string; modality:string;
  strengths:string[]; challenges:string[]; love:string; work:string; compatible:string[];
}
export const signs:Sign[] = [
{key:"aries",name:"Aries",ar:"الحمل",symbol:"♈",dates:"Mar 21 – Apr 19",element:"Fire",modality:"Cardinal",strengths:["initiative","courage","directness"],challenges:["impatience","impulsivity"],love:"Direct, energetic and action-oriented.",work:"Thrives with autonomy and fast decisions.",compatible:["leo","sagittarius","gemini"]},
{key:"taurus",name:"Taurus",ar:"الثور",symbol:"♉",dates:"Apr 20 – May 20",element:"Earth",modality:"Fixed",strengths:["stability","persistence","sensory appreciation"],challenges:["stubbornness","resistance to change"],love:"Values consistency, trust and tangible care.",work:"Strong in sustained, methodical execution.",compatible:["virgo","capricorn","cancer"]},
{key:"gemini",name:"Gemini",ar:"الجوزاء",symbol:"♊",dates:"May 21 – Jun 20",element:"Air",modality:"Mutable",strengths:["curiosity","adaptability","communication"],challenges:["restlessness","scattered focus"],love:"Needs mental stimulation and conversation.",work:"Strong where variety and communication matter.",compatible:["libra","aquarius","aries"]},
{key:"cancer",name:"Cancer",ar:"السرطان",symbol:"♋",dates:"Jun 21 – Jul 22",element:"Water",modality:"Cardinal",strengths:["care","intuition","loyalty"],challenges:["sensitivity","protectiveness"],love:"Seeks emotional safety and loyalty.",work:"Often excels in supportive, people-aware environments.",compatible:["scorpio","pisces","taurus"]},
{key:"leo",name:"Leo",ar:"الأسد",symbol:"♌",dates:"Jul 23 – Aug 22",element:"Fire",modality:"Fixed",strengths:["confidence","warmth","leadership"],challenges:["pride","need for recognition"],love:"Warm, expressive and generous.",work:"Enjoys visibility, creativity and leadership.",compatible:["aries","sagittarius","gemini"]},
{key:"virgo",name:"Virgo",ar:"العذراء",symbol:"♍",dates:"Aug 23 – Sep 22",element:"Earth",modality:"Mutable",strengths:["precision","service","analysis"],challenges:["overthinking","perfectionism"],love:"Shows care through practical attention.",work:"Strong in analysis, quality and systems.",compatible:["taurus","capricorn","cancer"]},
{key:"libra",name:"Libra",ar:"الميزان",symbol:"♎",dates:"Sep 23 – Oct 22",element:"Air",modality:"Cardinal",strengths:["diplomacy","balance","social awareness"],challenges:["indecision","conflict avoidance"],love:"Values reciprocity, beauty and dialogue.",work:"Strong in negotiation and collaboration.",compatible:["gemini","aquarius","leo"]},
{key:"scorpio",name:"Scorpio",ar:"العقرب",symbol:"♏",dates:"Oct 23 – Nov 21",element:"Water",modality:"Fixed",strengths:["focus","intensity","loyalty"],challenges:["guardedness","all-or-nothing thinking"],love:"Deep, private and loyalty-focused.",work:"Strong with complex problems and persistence.",compatible:["cancer","pisces","virgo"]},
{key:"sagittarius",name:"Sagittarius",ar:"القوس",symbol:"♐",dates:"Nov 22 – Dec 21",element:"Fire",modality:"Mutable",strengths:["optimism","exploration","honesty"],challenges:["bluntness","restlessness"],love:"Needs freedom, humor and shared adventure.",work:"Thrives with learning and broad horizons.",compatible:["aries","leo","aquarius"]},
{key:"capricorn",name:"Capricorn",ar:"الجدي",symbol:"♑",dates:"Dec 22 – Jan 19",element:"Earth",modality:"Cardinal",strengths:["discipline","ambition","reliability"],challenges:["rigidity","workaholism"],love:"Builds trust slowly through consistency.",work:"Strong in long-term planning and responsibility.",compatible:["taurus","virgo","scorpio"]},
{key:"aquarius",name:"Aquarius",ar:"الدلو",symbol:"♒",dates:"Jan 20 – Feb 18",element:"Air",modality:"Fixed",strengths:["originality","independence","ideas"],challenges:["detachment","unpredictability"],love:"Values friendship, freedom and intellectual connection.",work:"Strong with innovation and systems thinking.",compatible:["gemini","libra","sagittarius"]},
{key:"pisces",name:"Pisces",ar:"الحوت",symbol:"♓",dates:"Feb 19 – Mar 20",element:"Water",modality:"Mutable",strengths:["empathy","imagination","intuition"],challenges:["boundaries","escapism"],love:"Romantic, empathic and emotionally receptive.",work:"Often thrives in creative or people-centered roles.",compatible:["cancer","scorpio","taurus"]}
];

export function compatibility(a:Sign,b:Sign){
  const same = a.key===b.key;
  const elementScore = a.element===b.element ? 84 : (a.compatible.includes(b.key)||b.compatible.includes(a.key) ? 78 : 58);
  return {
    love: Math.min(96, elementScore + (same?4:0)),
    friendship: Math.min(96, elementScore + 5),
    communication: a.modality===b.modality ? Math.min(94,elementScore+2) : Math.min(94,elementScore+7),
    emotional: a.element==="Water"&&b.element==="Water" ? 90 : elementScore-2,
    lifestyle: a.modality===b.modality ? 72 : 80,
    overall: Math.round((elementScore*2 + (same?78:84))/3)
  };
}