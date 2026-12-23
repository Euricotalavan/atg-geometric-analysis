
// Requires the prior modulo-two and integral replay source strings.
const inv=w=>[...w].reverse().map(x=>-x),pow=(x,k)=>Array(Math.abs(k)).fill(k<0?-x:x);
const lv=w=>w.reduce((v,x)=>v^(1<<(Math.abs(x)-1)),0);
const matching=new Function(source.split("const totals=")[0]+"return rows.filter(r=>r.ranks.includes(5-r.b));")();
let receipt;new Function("source","console",phaseSource)(source,{log:x=>receipt=JSON.parse(x)});
function elim(r,u,sg){
 const rr=r.rel.map((w,i)=>({w:[...w],i}));const L=lv([...r.one,...r.two,...pow(1,r.del)]);
 const black=rr.find(q=>lv(q.w)===L);if(!black)throw Error("single black");
 const W=[...r.one,...pow(1,u),...r.two,...pow(1,u+r.del)],D=[...W];let J=[...r.j];
 const free=[1,2,3,4,5,6];
 while(rr.length){
 const k=rr.findIndex(v=>v.w.some(x=>Math.abs(x)>1&&Math.abs(x)<6&&v.w.filter(y=>Math.abs(x)===Math.abs(y)).length===1));
 const {w,i}=rr.splice(k,1)[0],zz=w.findIndex(x=>Math.abs(x)>1&&Math.abs(x)<6&&w.filter(y=>Math.abs(x)===Math.abs(y)).length===1);
 const z=w[zz],b=[...inv(w.slice(0,zz)),...(i===black.i?pow(6,2*sg):[]),...inv(w.slice(zz+1))],Z=z>0?b:inv(b);
 const f=x=>x===Math.abs(z)?Z:x===-Math.abs(z)?inv(Z):[x];
 const d=D.flatMap(f);D.splice(0,D.length,...d);J=J.flatMap(f);for(const o of rr)o.w=o.w.flatMap(f);free.splice(free.indexOf(Math.abs(z)),1);
 }
 return {free,D,J,black:black.i};
}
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

const R=[];
for(const q of receipt.rows){
 const r=matching[q.i];if(!(r.coh&&r.b===2&&(r.x.length===1||r.y.length===1)))continue;
 for(const sg of [-1,1]){
  const u=r.ranks.indexOf(3)+1,e=elim(r,u,sg),f=elim(r,u+2,sg),t=tensor(e.D,e.free);
  if(tensor(f.D,f.free)!==t||t===null||t&1||((t>>3)&1)!==1)throw Error("unexpected deck");
  const D=chain(e.D,e.free,t,0),E=chain(f.D,f.free,t,0),J0=chain(e.J,e.free,t,0),J1=chain(e.J,e.free,t,1);
  const DD=chain(e.D,e.free,t,1),EE=chain(f.D,f.free,t,1);
  if(D.some((x,i)=>x!==DD[i])||E.some((x,i)=>x!==EE[i]))throw Error("old chain equality");
  const mm=[],plus=[],Jp=J0.map((x,i)=>x+J1[i]);
  for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){
   for(let k=j+1;k<D.length;k++)mm.push(coeff(det3(D,J0,J1,i,j,k),det3(E,J0,J1,i,j,k),u));
   plus.push(coeff(det2(D,Jp,i,j),det2(E,Jp,i,j),u));}
  const H=uniq(mm),iv=uniq(plus);
  if(!H.includes("2,3")||H.some(x=>!["2,3","4,6","6,9"].includes(x))||iv.join()!=="2,3")throw Error("unexpected exact minors");
  if(q.offset!==0&&q.offset!==3)throw Error("unexpected actual phase offset");
  const hs=q.phases.map(v=>[v,Math.abs(2*v+3)]);
  if(hs.map(s=>s[1]).sort().join()!=="1,5")throw Error("unexpected genuine h classes");
  R.push({i:q.i,uParity:u%2,hiddenSign:sg,visibleAndHiddenBasis:e.free,deckParity:t,
     oldAffine:[D,E],liftedJ:[J0,J1],rankMinors:H,invariantMinors:iv,phaseIndex:hs});
 }
}
if(R.length!==16)throw Error("missing exact chart or cuff sign");
console.log(JSON.stringify(R));
