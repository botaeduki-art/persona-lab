import { Question } from "../types";

const L = ["Strongly disagree","Disagree","Neutral","Agree","Strongly agree"];

const q = (id:string,text:string,dimensionWeights:any,stage:string,tags:string[], facet?:string, reverse=false):Question => ({
  id,text,type:"likert",stage,dimensionWeights,facet,reverse,tags,options:L
});

export const questions: Question[] = [
q("o1","I enjoy exploring unfamiliar ideas even when I may not use them.",{openness:.9},"Basic Personality Signals",["curiosity","novelty"],"intellectual curiosity"),
q("o2","I prefer proven routines over experimenting with a different approach.",{openness:.8},"Basic Personality Signals",["novelty"],"openness",true),
q("o3","I often notice patterns or connections that others overlook.",{openness:.8},"Basic Personality Signals",["patterns"],"imagination"),
q("o4","Art, music, stories or design can strongly affect how I think.",{openness:.7},"Basic Personality Signals",["aesthetics"],"aesthetic sensitivity"),
q("c1","I finish important tasks even when motivation drops.",{conscientiousness:.9},"Work & Productivity",["discipline"],"self-discipline"),
q("c2","I keep plans, deadlines and commitments organized.",{conscientiousness:.8},"Work & Productivity",["planning"],"order"),
q("c3","I tend to prepare before entering a high-stakes situation.",{conscientiousness:.7},"Decision Making",["planning"],"deliberation"),
q("c4","I leave difficult tasks until the last moment.",{conscientiousness:.8},"Work & Productivity",["procrastination"],"self-discipline",true),
q("e1","After a social event, I usually feel energized rather than drained.",{extraversion:.9},"Social Behavior",["social-energy"],"enthusiasm"),
q("e2","In an unfamiliar group, I naturally start conversations.",{extraversion:.8},"Social Behavior",["social"],"assertiveness"),
q("e3","I enjoy being visible when a group needs someone to lead.",{extraversion:.7},"Social Behavior",["leadership"],"assertiveness"),
q("e4","I need substantial alone time after intense social interaction.",{extraversion:.8},"Social Behavior",["social-energy"],"gregariousness",true),
q("a1","I try to understand another person's perspective before responding.",{agreeableness:.9},"Relationships",["empathy"],"compassion"),
q("a2","I can disagree firmly without needing to put the other person down.",{agreeableness:.8},"Relationships",["conflict"],"politeness"),
q("a3","When someone makes a mistake, I focus first on what might help.",{agreeableness:.7},"Relationships",["support"],"compassion"),
q("a4","I become suspicious of people's intentions very quickly.",{agreeableness:.7},"Relationships",["trust"],"trust",true),
q("s1","When plans change suddenly, I can usually regain my balance quickly.",{emotionalStability:.9},"Stress & Pressure",["stress"],"resilience"),
q("s2","Small uncertainties can occupy my thoughts for a long time.",{emotionalStability:.9},"Emotional Patterns",["worry"],"anxiety sensitivity",true),
q("s3","Under pressure, I can separate the problem from my emotional reaction.",{emotionalStability:.8},"Stress & Pressure",["regulation"],"regulation"),
q("s4","I tend to replay mistakes long after they happened.",{emotionalStability:.7},"Emotional Patterns",["rumination"],"rumination",true),

q("o5","I would rather learn a new method than repeat an old one.",{openness:.7},"Self-Perception",["learning"],"flexibility"),
q("o6","I enjoy conversations that challenge my assumptions.",{openness:.8},"Values & Motivation",["challenge"],"intellectual curiosity"),
q("c5","I create systems to make recurring tasks easier.",{conscientiousness:.7},"Work & Productivity",["systems"],"order"),
q("c6","I usually know what the next concrete step is on a project.",{conscientiousness:.8},"Work & Productivity",["execution"],"organization"),
q("e5","I speak up when a group is stuck or indecisive.",{extraversion:.7},"Decision Making",["leadership"],"assertiveness"),
q("e6","I prefer collaborative environments to working alone for long periods.",{extraversion:.6},"Work & Productivity",["collaboration"],"gregariousness"),
q("a5","I can change my position when someone gives me a convincing reason.",{agreeableness:.6},"Decision Making",["flexibility"],"cooperation"),
q("a6","I actively celebrate other people's successes.",{agreeableness:.7},"Relationships",["support"],"compassion"),
q("s5","Criticism can feel personal even when I know it is useful.",{emotionalStability:.8},"Emotional Patterns",["criticism"],"reactivity",true),
q("s6","I can stay constructive during disagreement.",{emotionalStability:.6,agreeableness:.4},"Relationships",["conflict"],"regulation"),

q("o7","If a rule seems inefficient, I naturally wonder whether it should change.",{openness:.7},"Decision Making",["innovation"],"flexibility"),
q("o8","I like comparing several possible explanations before choosing one.",{openness:.6},"Decision Making",["analysis"],"intellectual curiosity"),
q("c7","I track progress toward long-term goals.",{conscientiousness:.9},"Values & Motivation",["goals"],"achievement"),
q("c8","My environment is usually arranged so I can find things quickly.",{conscientiousness:.7},"Work & Productivity",["order"],"order"),
q("e7","I am comfortable presenting an idea to people I do not know.",{extraversion:.8},"Social Behavior",["presentation"],"assertiveness"),
q("e8","I prefer to observe a new group before becoming active in it.",{extraversion:.7},"Social Behavior",["observation"],"gregariousness",true),
q("a7","I try to make decisions that account for how others will be affected.",{agreeableness:.7},"Values & Motivation",["care"],"compassion"),
q("a8","I value harmony even when a difficult conversation is necessary.",{agreeableness:.7},"Relationships",["harmony"],"politeness"),
q("s7","I can tolerate ambiguity without immediately needing an answer.",{emotionalStability:.7},"Decision Making",["uncertainty"],"resilience"),
q("s8","When I am overwhelmed, my first instinct is to avoid the problem.",{emotionalStability:.8},"Stress & Pressure",["avoidance"],"coping",true),

q("o9","I often seek experiences that broaden my worldview.",{openness:.8},"Values & Motivation",["growth"],"openness"),
q("o10","I am interested in understanding people whose lives are very different from mine.",{openness:.6,agreeableness:.3},"Relationships",["perspective"],"curiosity"),
q("c9","I set realistic limits on what I can complete in a day.",{conscientiousness:.7},"Work & Productivity",["planning"],"self-regulation"),
q("c10","I reliably follow through on promises I make.",{conscientiousness:.9},"Relationships",["reliability"],"responsibility"),
q("e9","I enjoy thinking out loud with other people.",{extraversion:.6},"Decision Making",["verbal"],"gregariousness"),
q("e10","I feel comfortable asking for attention when something matters.",{extraversion:.7},"Social Behavior",["assertiveness"],"assertiveness"),
q("a9","I usually assume good intent until there is evidence otherwise.",{agreeableness:.8},"Relationships",["trust"],"trust"),
q("a10","I can protect my boundaries without feeling guilty.",{agreeableness:.5,emotionalStability:.3},"Relationships",["boundaries"],"assertiveness"),
q("s9","After a setback, I can usually identify what I learned from it.",{emotionalStability:.8,openness:.2},"Self-Perception",["growth"],"resilience"),
q("s10","My emotional state strongly influences my decisions.",{emotionalStability:.7},"Decision Making",["emotion"],"regulation",true),

q("o11","I like learning simply because a topic is interesting.",{openness:.8},"Values & Motivation",["learning"],"curiosity"),
q("o12","I enjoy changing my environment to refresh my perspective.",{openness:.6},"Self-Perception",["change"],"novelty"),
q("c11","I review important work before considering it finished.",{conscientiousness:.8},"Work & Productivity",["quality"],"deliberation"),
q("c12","I am comfortable using checklists for complex work.",{conscientiousness:.6},"Work & Productivity",["systems"],"order"),
q("e11","I gain momentum from discussing an idea with someone else.",{extraversion:.6},"Work & Productivity",["collaboration"],"enthusiasm"),
q("e12","I can take the lead when no one else is stepping forward.",{extraversion:.8},"Social Behavior",["leadership"],"assertiveness"),
q("a11","I notice when someone in a group is being left out.",{agreeableness:.8},"Social Behavior",["empathy"],"compassion"),
q("a12","I prefer resolving conflict rather than letting resentment build.",{agreeableness:.7,emotionalStability:.3},"Relationships",["repair"],"cooperation"),
q("s11","I can calm myself before responding to a difficult message.",{emotionalStability:.8},"Communication",["pause"],"regulation"),
q("s12","Uncertainty about the future can make it hard for me to focus.",{emotionalStability:.8},"Stress & Pressure",["uncertainty"],"worry",true)
];