import {readFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync(new URL('./directory.json',import.meta.url),'utf8'));
export function lookup(city){
 const q=String(city??'').trim().toLowerCase();
 return rows.filter(r=>r.city.toLowerCase()===q||r.slug===q).map(r=>({...r}));
}
