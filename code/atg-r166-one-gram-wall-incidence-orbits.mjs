// R166: exact one-extra-planar-quartet incidence guide, no distances or solver.
const T=[2,4,7],E=[],W=[];
const name=q=>q.map(i=>i+1).join("");
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)E.push([i,j]);
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++)for(let l=k+1;l<8;l++){
 const q=[i,j,k,l];
 if(q.filter(x=>T.includes(x)).length===3)continue;
 let m=0;
 for(let c=0;c<4;c++)for(let d=c+1;d<4;d++)m|=1<<E.findIndex(([a,b])=>a===q[c]&&b===q[d]);
 W.push([q,m]);
}
const all=(1<<28)-1, smin=m=>{const p=m&(m-1);return !(p&(p-1));};
const reps=["1246","1234","1235"], answers={};
for(const wname of reps){
 const oct=W.findIndex(([q])=>name(q)===wname),out={};
 for(let g=0;g<5**8;g++){
  let c=g,a=[],r=0;
  for(let i=0;i<8;i++){
   const p=c%5;c=(c/5)|0;
   if(p>r+1){a=[];break;} // one representative per open-page permutation
   if(p>r)r=p;a.push(p);
  }
  if(a.length!==8)continue;
  const h=a.map(v=>v?1<<v:0),L=[];
  if(!smin(W[oct][0].reduce((x,i)=>x|h[i],0)))continue;
  for(let pos=0;pos<W.length;pos++)if(pos!==oct){
   const [q,m]=W[pos];if(smin(q.reduce((x,i)=>x|h[i],0)))L.push(m);
  }
  const first=L.length?L[0]:all;
  for(let v=first;v;){
   const lo=v&-v,i=31-Math.clz32(lo);v-=lo;
   if(W[oct][1]&lo)continue;
   let free=all&~lo&~W[oct][1];for(const w of L)if(!(w&lo))free&=w;
   for(;free;){
    const lo2=free&-free,j=31-Math.clz32(lo2);free-=lo2;
    if((first&lo2)&&j<i)continue;
    const occ=Array(5).fill(0);a.forEach(p=>occ[p]++);
    const ta=new Set(T.map(i=>a[i])), type=[E[i],E[j]].map(e=>e.filter(v=>T.includes(v)).length).sort().join("");
    const key=[occ[0],occ.slice(1).sort((a,b)=>b-a).join(""),ta.size-(ta.has(0)?1:0),ta.has(0)?1:0,type].join("|");
    out[key]=(out[key]??0)+1;
    if(wname==='1246'){
      const qs=W[oct][0],u=T.filter(i=>a[T.find(j=>j!==i&&a[j]===a[i])]===a[i]);
      const c=T.find(i=>!u.includes(i)),e=E.flat().find(i=>!T.includes(i)&&!qs.includes(i));
      const m=[...E[i],...E[j]], contains=(p,q)=>[E[i],E[j]].some(r=>r.includes(p)&&r.includes(q));
      if(occ[0]!==0||occ.slice(1).some(p=>p!==2)||u.length!==2||c===undefined||e===undefined||
         a[c]!==a[e]||!contains(u[0],u[1])||!contains(c,e)||!u.every(x=>m.includes(x))||!m.includes(c)||!m.includes(e)||
         new Set(qs.map(x=>a[x])).size!==2||[a[u[0]],a[c]].some(p=>qs.some(x=>a[x]===p)))throw Error("all-F release pattern");
    }
   }
  }
 }
 answers[wname]=out;
}
const wanted={
 "1246":{"0|2222|2|0|12":9},
 "1234":{"0|2222|2|0|01":12,"0|2222|2|0|02":3,"0|2222|3|0|11":6},
 "1235":{"1|2221|1|1|01":6,"0|3221|2|0|01":24,"0|3221|1|0|01":6,"0|2222|3|0|01":6,"0|2222|2|0|00":6,"0|2222|2|0|01":9}
};
for(const q of reps)if(JSON.stringify(Object.entries(answers[q]).sort())!==JSON.stringify(Object.entries(wanted[q]).sort()))throw Error("orbit table");
console.log(JSON.stringify(answers));
