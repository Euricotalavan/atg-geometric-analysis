// Finite ordered free-word bookkeeping for disjoint inverse rectangles.
// Node: run with --ledger to see witnesses and exact cuff words for all 48 survivors.

const ga=[[1],[2],[-1],[-2]], gb=[[1],[2],[-2],[-1]];
const cat=(a,b)=>{const s=a.slice();for(const x of b){if(s.at(-1)===-x)s.pop();else s.push(x)}return s};
const inv=a=>a.slice().reverse().map(x=>-x);
const perms=(a)=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(b=>[x,...b])):[[]];
function chart(w,shared) {
  const N=w.length, n=N/2, pos=new Map(w.map((x,i)=>[x,i]));
  const q=(g,x)=>x<0 ? [] : (shared&&g===ga&&Math.abs(g[x-1][0])===2?[]:g[x-1]);
  const flip=Array.from({length:2*N},(_,e)=>e%2 ? 2*((e>>1)+N-1)% (2*N) : (e+3)%(2*N));
  const rot=new Array(2*N), smoothing=[];
  for(let i=1;i<=n;i++){
    const p=2*pos.get(i),m=2*pos.get(-i),u=[p,m,p+1,m+1];
    smoothing.push(u);u.forEach((h,k)=>rot[h]=u[(k+1)%4]);
  }
  const fs=[ga,gb].map(g=>[...w].flatMap((x,k)=>[
     cat(inv(q(g,x)),q(g,w[(k+1)%N])),
     cat(inv(q(g,x)),q(g,w[(k+N-1)%N]))
  ]));
  const paths=step=>{
    const seen=new Set(),out=[];
    for(let h=0;h<2*N;h++){
      if(seen.has(h))continue;
      let a=[],b=[],p=[],x=h;
      do{seen.add(x);p.push(x);a=cat(a,fs[0][x]);b=cat(b,fs[1][x]);x=step[flip[x]]}while(x!==h);
      out.push({a,b,p});
    }
    return out;
  };
  const bound=paths(rot), genus=(2+n-bound.length)/2;
  let success=null;
  for(let mask=0;mask<(1<<n);mask++){
    const p=[];
    for(let i=0;i<n;i++){
      const u=smoothing[i], k=(mask>>i)&1;
      for(let j=0;j<2;j++){const a=u[(k+2*j)%4],b=u[(k+2*j+1)%4];p[a]=b;p[b]=a;}
    }
    const z=paths(p);
    if(z.some(x=>!x.a.length&&x.b.length)&&z.some(x=>!x.b.length&&x.a.length)){success={mask,z};break}
  }
  return{bound,genus,success}
}

const ws=[[1,4,2,3],[1,3,2,4]];
const cert=(a,n)=>a.every(x=>x<=n);
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const stats={ordinary:0,single:0,pair:0,triple:0,any3:0,singleOrPairOr3:0};
const examples={};const ledger=[];
const extra={};
const A=[[1,-3],[2,-4],[3,-1],[4,-2]];
const B=[[1,-4],[2,-3],[3,-2],[4,-1]];
const types=[
 {label:"generic",v:null},
 ...[[1,2],[1,-2],[2,1],[2,-1]].map(([a,c])=>({label:a+","+c,v:[a,c,-a,-c]}))
];
const intersects=(idx,[a,b],[c,d])=>{
 const p=idx[a],q=idx[b],r=idx[c],s=idx[d],u=x=>p<q?p<x&&x<q:x>p||x<q;
 return u(r)!==u(s)
};
function gate(idx,l,t){
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
  if((t.v===null||Math.abs(t.v[i]-t.v[j])>2)&&intersects(idx,l[i],l[j]))return false;
 return true;
}
for(const a of types)for(const b of types)extra[a.label+"|"+b.label]={survive:0,quadCut:0,words:null};

for(const suf of perms([2,3,4,-1,-2,-3,-4])){
 const w=[1,...suf], idx=Object.fromEntries(w.map((x,i)=>[x,i]));
 const cuts=[];
 for(let j=0;j<2;j++){
  const p=ws[j];const fw=[];
  for(let k=0;k<4;k++){
   const a=idx[-p[(k+3)%4]],b=idx[p[k]],d=Array(8).fill(0);
   for(let t=a;t!==b;t=(t+1)%8)d[t]=1;
   fw.push(d);
  }
  for(let mask=0;mask<16;mask++)if(![0,15,5,10].includes(mask)){
   const f=fw.map((d,k)=> (mask>>k)&1?d.map(u=>1-u):d).reduce(add);
   cuts.push({f,j,mask})
  }
 }
 const bad1=cuts.find(({f})=>cert(f,1));
 let bad2,bad3;
 for(let i=0;i<cuts.length&&!bad2;i++)for(let j=i+1;j<cuts.length;j++)
   if(cert(add(cuts[i].f,cuts[j].f),2)){bad2=[cuts[i],cuts[j]];break}
 if(!bad1&&!bad2){
  for(let i=0;i<cuts.length&&!bad3;i++)for(let j=i+1;j<cuts.length&&!bad3;j++){
   const u=add(cuts[i].f,cuts[j].f);
   if(u.some(x=>x>3))continue;
   for(let k=j+1;k<cuts.length;k++)if(cert(add(u,cuts[k].f),3)){bad3=[cuts[i],cuts[j],cuts[k]];break}
  }
 }
 ++stats.ordinary;
 if(gate(idx,A,types[0])&&gate(idx,B,types[0])&&!(bad1||bad2||bad3)){
  const q=chart(w,false), comp=q.success?.z.filter(x=>(!x.a.length&&x.b.length)||(!x.b.length&&x.a.length))??[];
  for(const v of comp)for(const a of [v.a,v.b])if(a.length&&(a.length!==2||Math.abs(a[0])===Math.abs(a[1])||a[0]*a[1]>=0))throw Error("pure generator difference");
  const cf=q.bound.map(x=>({a:x.a,b:x.b,arcCount:x.p.length,arcIndices:x.p.map(h=>h%2?((h>>1)+7)%8:h>>1)}));
  ledger.push({w,g:q.genus,cuffs:cf,smoothing:q.success});
 }
for(const a of types)if(gate(idx,A,a))for(const b of types)if(gate(idx,B,b)){
 const x=extra[a.label+"|"+b.label];++x.survive;if(bad1||bad2||bad3)++x.quadCut;else if(x.words===null)x.words=w;
}
 if(bad1){++stats.single;if(!examples.single)examples.single={w,bad1};}
 if(bad2){++stats.pair;if(!examples.pair&&!bad1)examples.pair={w,bad2};}
 if(bad3){++stats.triple;if(!examples.triple)examples.triple={w,bad3};}
 if(bad1||bad2||bad3)++stats.singleOrPairOr3;
}

function check(a,s){if(!a)throw Error(s);}
const cls=t=>t.label==="generic"?"G":t.v[0]*t.v[1]>0?"E+":"E-";
const expect={
 "G|G":[80,32],"G|E+":[288,128],"G|E-":[120,32],
 "E+|G":[288,128],"E+|E+":[728,272],"E+|E-":[486,128],
 "E-|G":[120,32],"E-|E+":[486,128],"E-|E-":[292,32]};
for(const a of types)for(const b of types){
 const x=extra[a.label+"|"+b.label],e=expect[cls(a)+"|"+cls(b)];
 check(x.survive===e[0]&&x.quadCut===e[1],"matching/gap count");
}
check(ledger.length===48,"generic survivor total");
const found=ledger.filter(x=>x.smoothing), rem=ledger.filter(x=>!x.smoothing);
check(found.length===32&&found.filter(x=>x.g===0).length===16&&found.filter(x=>x.g===1).length===16,"smoothing count");
const g2=rem.filter(x=>x.g===2), last=rem.filter(x=>x.g!==2);
check(g2.length===8&&g2.every(x=>x.cuffs.length===2&&x.cuffs.every(c=>!c.a.length&&!c.b.length)),"two-cuff word count");
const rep0=[1,-1,3,-3,2,-2,4,-4], rep1=[1,-2,3,-4,2,-1,4,-3];
function roster(w){
 const flip=w.map(x=>Math.abs(x)===3?4*Math.sign(x):Math.abs(x)===4?3*Math.sign(x):x);
 const rev=w=>[w[0],...w.slice(1).reverse()];
 return [w,flip,rev(w),rev(flip)].map(a=>a.join(",")).sort();
}
for(const [g,w] of [[0,rep0],[1,rep1]]){
 const z=last.filter(x=>x.g===g), k=z.map(x=>x.w.join(",")).sort();
 check(JSON.stringify(k)===JSON.stringify(roster(w)),"residual orbit");
 for(const x of z){
  const C=x.cuffs.filter(c=>!c.a.length&&!c.b.length);
  check(C.length===2&&C.some(c=>c.arcCount===4&&new Set(c.arcIndices).size===4)&&
        C.some(c=>c.arcCount===8&&new Set(c.arcIndices).size===8),"actual cuff arc lengths");
 }
}
const details=typeof process!=="undefined"&&process.argv.includes("--ledger");
console.log(JSON.stringify({countsBeforeAndCut:expect,
 generic:{matchings:80,quadCut:32,smoothing:32,commonCuffsGenus2:8,last:last.length},reps:[rep0,rep1]}));
if(details)for(const x of ledger)console.log(JSON.stringify(x));