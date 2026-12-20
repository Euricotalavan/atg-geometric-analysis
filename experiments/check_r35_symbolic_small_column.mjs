// R35: the exceptional low-abelian-column branches in the marked family.
// The paired face templates and the two infinite slab types are proved in the note.
const face0=[
 ["u0+","vPm2-"],["u0-","vzero+"],["u1+","vPm1-"],["u1-","vone+","vNm1-","vNm4+"],
 ["u2+","vP-"],["u2-","vNm3+"],["u3+","vPp1-"],["u3-","vNm2+"],
 ["u4+","vPm3-","vPm1+","vPp2-"],["u4-","vNm1+"]
];
const phiV={Pm2:"aB",zero:"Ba",Pm1:"Ba",one:"aB",Nm1:"aB",Nm4:"aB",P:"aB",Nm3:"BBaBB",Pp1:"BBaBB",Nm2:"Ba",Pm3:"Ba",Pp2:"Ba"};
const twin=h=>h.slice(0,-1)+(h.endsWith("+")?"-":"+");
const sg=h=>h.endsWith("+")?1:-1;
const anti=w=>[...w].reverse().map(x=>({a:"A",A:"a",B:"b",b:"B"})[x]).join("");
const power=(w,n)=>n===1?w:anti(w);
function qq(w){const s=[];for(const x of w){
 const t=x.toLowerCase()==="a"?"a":"B",mod=t==="a"?2:3,base=x==="b"?2:1;
 const n=(base+(s.at(-1)?.[0]===t?s.pop()[1]:0))%mod;if(n)s.push([t,n]);
}return s.map(([t,n])=>t.repeat(n)).join("");}
const phase=h=>phiV[h.slice(1,-1)];
function xs(k,j){
 const a=(+k[1]+1)%5,b=(+j[1]+1)%5;
 return "aaBBBaaBBB".slice(a,a+(b-a+5)%5);
}
function invariant(b,msg){if(!b)throw Error(msg);}
let records=[];
for(const f0 of face0)for(const i of f0.filter(h=>h[0]==="v")){
 const j=f0.find(h=>h[0]==="u"),e=sg(i)*sg(j),c="c"+i,d="c"+twin(i),k=twin(j);
 const F=face0.map(f=>f.map(h=>h[0]==="v"&&sg(h)===sg(i)?"c"+h:h)).concat([[i,d]]);
 const R=new Map();for(const f of F)f.forEach((h,x)=>{invariant(!R.has(h),"duplicate bank");R.set(h,f[(x+1)%f.length]);});
 function swap(a,b){invariant(R.has(a)&&R.has(b),"missing splice");const z=R.get(a);R.set(a,R.get(b));R.set(b,z);}
 swap(c,j);swap(d,k);const seen=new Set();let n=0;
 for(const a of R.keys())if(!seen.has(a)){
  const fs=[];let h=a;do{invariant(!seen.has(h),"cycle collision");seen.add(h);fs.push(h);h=R.get(h);}while(h!==a);
  for(const x of fs.filter(h=>h[0]==="v"))for(const y of fs.filter(h=>h[0]!=="v")){
   const s=sg(x)*sg(y)*(y[0]==="c"?e:1);if(s!==-e)continue;
   const route=y[0]==="u"?xs(y,j):"";
   const tr=y[0]==="c"?power(phase(y.slice(1)),e):route+power(phase(i),e)+power(route,-1);
   invariant(qq(phase(x)+power(tr,s))==="","nonzero small-column quotient");n++;
  }
 }
 records.push([i,j,e,n]);
}
const totals=[-1,1].map(e=>records.filter(r=>r[2]===e).reduce((a,r)=>a+r[3],0));
invariant(records.length===14&&totals.join()==="80,20","wrong exceptional inventory");
console.log(JSON.stringify({records,totals},null,2));
