import { Answer } from "../types";
const KEY="persona-lab-progress-v1";
export function saveProgress(answers:Answer[]){ localStorage.setItem(KEY,JSON.stringify(answers)); }
export function loadProgress():Answer[]{ try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return []} }
export function clearProgress(){localStorage.removeItem(KEY)}
export function exportJSON(answers:Answer[]){ 
  const blob=new Blob([JSON.stringify({version:1,answers},null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="persona-lab-results.json"; a.click(); URL.revokeObjectURL(a.href);
}
export function encodeShare(answers:Answer[]){ return btoa(unescape(encodeURIComponent(JSON.stringify(answers)))); }
export function decodeShare(s:string):Answer[]|null{ try{return JSON.parse(decodeURIComponent(escape(atob(s))))}catch{return null} }