// All exceptional p-ratio cases for real 4×6 support. Exact JS integer replay.

"use strict";
const A=[1,1,-1,-1,-2,2,-1,-1,1,1,2,-2],
      B=[1,-1,2,3,-2,-3,-1,1,-2,-3,2,3],
      inv=i=>(i+6)%12;
const sgn=i=>i<6?1:-1;
const Alpha=[1,-1,2,-2], Beta=[1,-1,2,-2,3,-3];
function makeRows(X,R){
 return Object.fromEntries(R.map(r=>[r,Array.from({length:12},(_,i)=>i).filter(i=>X[i]===r)]));
}
const AR=makeRows(A,Alpha),BR=makeRows(B,Beta);
function gap(x,a,b){return (x-a+12)%12<(b-a+12)%12&&(x-a+12)%12>0;}
function cross(x,y,u,v){return gap(u,x,y)!==gap(v,x,y);}
function reduce(w){let s=[];for(let x of w)if(s.at(-1)==-x)s.pop();else s.push(x);return s;}
function inverse(w){return w.toReversed().map(x=>-x);}
function key(w){return w.join(",");}
function configs(){
 const models=[];
 for(const j of [2,3])for(const s of [-1,1]){
   let w=[[1],[2],[3]];w[0]=[s*j,s*j];models.push(w);
   w=[[1],[2],[3]];w[j-1]=[s,s];models.push(w);
 }
 for(const x of [2,-2])for(const y of [3,-3])
    models.push([[x,y],[2],[3]],[[y,x],[2],[3]]);
 const seen=new Set();
 return models.map(w=>{
   const M=Object.fromEntries(Beta.map(r=>[r,r>0?w[r-1]:inverse(w[-r-1])]));
   const keys=Beta.map(r=>key(M[r]));
   if(new Set(keys).size!==6)throw Error("repeated beta atom");
   const pairs=[];
   for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
     const a=Beta[i],b=Beta[j],q=reduce([...inverse(M[a]),...M[b]]);
     const k=keys.indexOf(key(q)),v=Beta[k];
     if(k>=0)pairs.push({a,b,x:BR[v],r:v,ai:i,bi:j});
   }
   const signature=JSON.stringify(pairs.map(p=>[p.a,p.b,p.r]));
   if(pairs.length!==3||!pairs.some(p=>Math.abs(p.a)===1||Math.abs(p.b)===1)||seen.has(signature))
      throw Error("bad exceptional ratio signature");
   seen.add(signature);return {w,pairs};
 });
}
const Cfg=configs();
const X=AR[1],Y=AR[-1],XP=X.filter(i=>i<6),XN=X.filter(i=>i>=6),
      YP=Y.filter(i=>i<6),YN=Y.filter(i=>i>=6);
const arPlus=Alpha.map(r=>AR[r].filter(i=>i<6));
const arMinus=Alpha.map(r=>AR[r].filter(i=>i>=6));
const bPlus=Beta.map(r=>BR[r].find(i=>i<6));
const bMinus=Beta.map(r=>BR[r].find(i=>i>=6));
function alphaGate(pos,limit){
 if(cross(pos[0],pos[6],pos[1],pos[7]))return false;
 if(!cross(pos[XP[0]],pos[XP[1]],pos[XN[0]],pos[XN[1]])||
    !cross(pos[YP[0]],pos[YP[1]],pos[YN[0]],pos[YN[1]]))return false;
 const u=[],v=[];
 for(let i=0;i<limit;i++)for(let p of arPlus[i]){
   let q=null,g=20;
   for(let n of arMinus[i]){
     const t=(pos[inv(n)]-pos[inv(p)]+12)%12;
     if(t<g){q=n;g=t;}
   }
   const r=arMinus[i].find(n=>n!==q)??q;
   u.push([pos[p],pos[q]]);v.push([pos[p],pos[r]]);
 }
 return [u,v].every(a=>a.every(([p,q],i)=>a.slice(i+1).every(([r,s])=>!cross(p,q,r,s))));
}
function betaGates(pos,conf){
 const ar=bPlus.map((p,i)=>[pos[inv(p)],pos[inv(bMinus[i])]]);
 const data=[[],[]];
 for(let h=0;h<conf.pairs.length;h++){
    const {ai,bi,x}=conf.pairs[h], [a,b]=ar[ai],[c,d]=ar[bi];
    for(let k=0;k<2;k++){
       const e=x[k],f=inv(e);
       if(pos[e]===a||pos[e]===b||pos[f]===c||pos[f]===d)return 0;
       const i=+!gap(pos[e],a,b),j=+!gap(pos[f],c,d);
       if(i!==j)return 0;
       data[i].push({ai,bi,e,f,sign:sgn(e)});
    }
 }
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
   const isCross=cross(pos[bPlus[i]],pos[bMinus[i]],pos[bPlus[j]],pos[bMinus[j]]);
   const count=data[0].filter(a=>a.ai===i&&a.bi===j).length;
   if(!!(count%2)!==isCross)return 1;
 }
 return 2;
}

function run(){
 const high=[...AR[1],...AR[-1]], low=[...AR[2],...AR[-2]];
 const H=new Int8Array(8),pos=new Int8Array(12);
 const counts=Cfg.map(({w,pairs})=>({w,ratios:pairs.map(p=>[p.a,p.b,p.r]),side:0,parity:0}));
 let highCount=0,merged=0,alpha=0;
 function merge(p,h,bits){
    if(p===12){merged++;if(!alphaGate(pos,4))return;alpha++;
      for(const [j,c] of Cfg.entries()){
        const v=betaGates(pos,c);if(v)counts[j].side++;if(v===2)counts[j].parity++;
      }
      return;
    }
    if(h<8){pos[H[h]]=p;merge(p+1,h+1,bits);}
    for(let i=0;i<4;i++)if(!(bits>>i&1)){pos[low[i]]=p;merge(p+1,h,bits|1<<i);}
 }
 function highGo(p,used){
    if(p===8){for(let i=0;i<8;i++)pos[H[i]]=i;if(!alphaGate(pos,2))return;highCount++;merge(1,1,0);return;}
    for (const x of high) if(!(used>>x&1)){
      H[p]=x;pos[x]=p;highGo(p+1,used|1<<x);
    }
 }
 H[0]=0;pos[0]=0;highGo(1,1);
 if(alpha!==19712||counts.length!==16||counts.some(x=>x.parity!==0))throw Error("failed exact checks");
 return {all:39916800,highCount,merged,alpha,counts};
}
console.log(JSON.stringify(run()));
