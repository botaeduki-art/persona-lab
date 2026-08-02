import {describe,it,expect} from "vitest";
import {score} from "./scoring";
import {questions} from "../data/questions";
describe("scoring engine",()=>{
 it("returns bounded trait scores",()=>{
   const answers=questions.map(q=>({questionId:q.id,value:3,option:q.options[2]}));
   const a=score(questions,answers);
   Object.values(a.traits).forEach(v=>expect(v).toBeGreaterThanOrEqual(0));
   Object.values(a.traits).forEach(v=>expect(v).toBeLessThanOrEqual(100));
 });
 it("separates confidence from trait",()=>{
   const answers=questions.slice(0,5).map(q=>({questionId:q.id,value:5,option:q.options[4]}));
   const a=score(questions,answers);
   expect(a.dataQuality).toBeLessThan(100);
 });
});