
// Requires the prior modulo-two and integral replay source strings.
const inv=w=>[...w].reverse().map(x=>-x),pow=(x,k)=>Array(Math.abs(k)).fill(k<0?-x:x);
const lv=w=>w.reduce((v,x)=>v^(1<<(Math.abs(x)-1)),0);
const matching=new Function(source.split("const totals=")[0]+"return rows.filter(r=>r.ranks.includes(5-r.b));")();
let receipt;new Function("source","console",phaseSource)(source,{log:x=>receipt=JSON.parse(x)});
function tensor(w,free){
 let p=0;const q=free.map(()=>0);for(const x of w){const v=1<<free.indexOf(Math.abs(x)),l=x<0?p^v:p;for(let j=0;j<free.length;j++)if(l>>j&1)q[j]^=v;p^=v;}if(p)throw Error("old odd");
 const dot=(x,y)=>x&&y?((x&y).toString(2).split("1").length-1)%2:0;
 const T=[...Array(1<<free.length).keys()].filter(x=>q.every((v,i)=>dot(v,x)===(v>>i&1)));
 return T.length===1?T[0]:null;
}
function chain(w,f,t,p){
 const a=Array(f.length*2).fill(0),start=p;for(const x of w){const i=f.indexOf(Math.abs(x)),b=(t>>i)&1;if(x<0)p^=b;a[2*i+p]+=x>0?1:-1;if(x>0)p^=b;}
 if(p!==start)throw Error("odd");
 return a;
}
function det3(a,b,c,i,j,k){return a[i]*(b[j]*c[k]-b[k]*c[j])-b[i]*(a[j]*c[k]-a[k]*c[j])+c[i]*(a[j]*b[k]-a[k]*b[j]);}
function det2(a,b,i,j){return a[i]*b[j]-a[j]*b[i];}
function coeff(x,y,u){const a=(y-x)/2,b=x-a*u;if(!Number.isInteger(a))throw Error("noninteger");return [a,b];}
function uniq(v){const o=new Set(v.filter(a=>a.some(Boolean)).map(([a,b])=>a>=0&&(a||b>=0)?[a,b].join(","):[-a,-b].join(",")));return [...o].sort();}


const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);
function visible(r,u){
 const rr=r.rel.map((w,i)=>({w:[...w],i})),free=[1,2,3,4,5],D=[...r.one,...pow(1,u),...r.two,...pow(1,u+r.del)];let J=[...r.j];
 const cw=[];const L=lv(D);
 for(let z=0;z<8;z++){let b=0;for(let i=0;i<3;i++)if(z>>i&1)b^=lv(r.rel[i]);if(b===L)cw.push(z);}
 if(cw.length!==1)throw Error("original cuff coloring");
 const black=Array.from({length:3},(_,i)=>i).filter(i=>cw[0]>>i&1);
 if(black.length!==2)throw Error("wrong white disk count");
 while(rr.length){
  const k=rr.findIndex(v=>v.w.some(x=>Math.abs(x)>1&&Math.abs(x)<6&&v.w.filter(y=>Math.abs(x)===Math.abs(y)).length===1));
  const {w,i}=rr.splice(k,1)[0],zz=w.findIndex(x=>Math.abs(x)>1&&Math.abs(x)<6&&w.filter(y=>Math.abs(x)===Math.abs(y)).length===1);
  const z=w[zz],b=[...inv(w.slice(0,zz)),6+i,...inv(w.slice(zz+1))],Z=z>0?b:inv(b);
  const f=x=>x===Math.abs(z)?Z:x===-Math.abs(z)?inv(Z):[x];
  const d=D.flatMap(f);D.splice(0,D.length,...d);J=J.flatMap(f);for(const o of rr)o.w=o.w.flatMap(f);free.splice(free.indexOf(Math.abs(z)),1);
 }
 return {free,D,J,black};
}
function model(e,typ,sg){
 const X=e.free.slice(), M=[], odd=new Set();
 const newG=()=>{const x=9+X.length;X.push(x);return x;};
 const cuff=f=>{
  if(f==="d")return [];
  if(f==="n"){const x=newG();odd.add(x);return [x,x];}
  if(f==="o"){const x=newG(),y=newG();return [x,y,-x,-y];}
  if(f==="N"){const x=newG(),y=newG();odd.add(x);odd.add(y);return [x,x,y,y];}
  if(f==="a")return [];
  throw Error("wrong hidden type");
 };
 if(typ.length===2){
  e.black.forEach((k,j)=>M[k]=sg>>j&1?cuff(typ[j]):inv(cuff(typ[j])));
 }else{
  const p=newG(),t=newG(),w=cuff(typ[0]),[a,b]=e.black;
  M[a]=sg&1?[p]:[-p];const v=[-p,...inv(w)]; M[b]=[t,...(sg&2?v:inv(v)),-t];
 }
 const sub=x=>Math.abs(x)<6?[x]:x>0?M[x-6]??[]:inv(M[-x-6]??[]);
 return {free:X,D:e.D.flatMap(sub),J:e.J.flatMap(sub),odd};
}
const out=[];
for(const q of receipt.rows){const r=matching[q.i];if(!(r.coh&&r.b===3&&(r.x.length===1||r.y.length===1)))continue;
 for(const u of q.phases){const e=visible(r,u);for(const type of ["dN","Nd","do","od","nn","No","oN","oo"])for(let sg=0;sg<4;sg++){
  const f=model(e,type,sg),t=tensor(f.D,f.free);
  if(t===null||t&1||f.free.slice(2).some((x,i)=>Boolean(t>>(i+2)&1)!==f.odd.has(x)))throw Error("bad deck");
  const D=chain(f.D,f.free,t,0),E=chain(f.D,f.free,t,1),J0=chain(f.J,f.free,t,0),J1=chain(f.J,f.free,t,1);
  if(D.some((x,i)=>x!==E[i])||D.reduce(gcd,0)!==1)throw Error("bad old lifts");
  let H=0,P=0,A=0,Jp=J0.map((x,i)=>x+J1[i]),Ja=J0.map((x,i)=>x-J1[i]);
  for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){
   for(let k=j+1;k<D.length;k++)H=gcd(H,det3(D,J0,J1,i,j,k));
   P=gcd(P,det2(D,Jp,i,j));A=gcd(A,det2(D,Ja,i,j));
  }
  if(!H||H%3||A%3||P%3===0)throw Error("failed anti-three");out.push({i:q.i,u,type,sg,h:H,P,A});
 }}}
if(out.length!==512)throw Error("missing separate signed template");
const counts={};for(const z of out){const k=[z.h,z.P,z.A].join("/");counts[k]=(counts[k]??0)+1;}
console.log(JSON.stringify({count:out.length,counts,rows:out}));