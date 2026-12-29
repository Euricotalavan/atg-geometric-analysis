// Exact serialization of every original cap-compatible key and every subset/phase row.
// Per original key: 14 letters + subset count width2 base36. Per subset: mask hex1,
// canonical group index width2 base36, cyclic-start shifts padded width4,
// actual target match count width2 base36, then each target candidate index width2 base36.
const pad=(x,w)=>x.toString(36).padStart(w,"0"),keys=Object.keys(out.groups),result={};
for(let [l,R] of Object.entries(out.result)){let raw=R.raw.map(([s,subs])=>s+pad(subs.length,2)+subs.map(([m,k,shift,hits])=>m.toString(16)+pad(keys.indexOf(k),2)+shift.join("").padEnd(4,"-")+pad(hits.length,2)+hits.map(i=>pad(i,2)).join("")).join("")).join("");result[l]={raw,...Object.fromEntries(Object.entries(R).filter(([k])=>k!=="raw"))};}
return {groups:out.groups,result};