export type ScanRecord = {id:string; url:string; score:number; verdict:'Low'|'Medium'|'High'|'Critical'; createdAt:string; summary:string};
const KEY='cybersentinel.scan-history.v1';
export function getHistory():ScanRecord[]{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
export function saveScan(scan:ScanRecord){const next=[scan,...getHistory()].slice(0,40);localStorage.setItem(KEY,JSON.stringify(next));return next}
export function clearHistory(){localStorage.removeItem(KEY)}
