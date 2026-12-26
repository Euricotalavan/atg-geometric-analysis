"use strict";
// The genuine six-turn edge groups in the actual native pillowcase free product.
// Labels and the entire typed fold apply the prior exact six-turn factor model.
function red(w,cyc=false){let a=[];for(let x of w){if(a.at(-1)===-x)a.pop();else a.push(x)}if(cyc){let i=0,j=a.length;while(j-i>1&&a[i]===-a[j-1]){i++;j--}a=a.slice(i,j)}return a}
function inv(w){return w.slice().reverse().map(x=>-x)}
function tr(w,i,s){let a=i+1,b=(i+1)%8+1,g=s>0?[a,b,-a]:[b],h=s>0?[a]:[-b,a,b];return red(w.flatMap(x=>Math.abs(x)===a?(x>0?g:inv(g)):Math.abs(x)===b?(x>0?h:inv(h)):[x]))}
function pair(w,s){let i=Math.abs(s)-1;return tr(tr(w,i,Math.sign(s)),i+4,-Math.sign(s))}

const aff=[null, [0,0,0,1],[0,1,0,1],[1],[1],[0,1,1,1],[0,0,1,1],[2],[2]];
function graphC(ws){let o=[];for(let g of ws){
   let h=o.at(-1);if(!h || h[0]!==g[0]){o.push(g);continue}
   o.pop();if(g[0]!==0)continue;
   let p=h[3],s=p?-1:1, x=h[1]+s*g[1],y=h[2]+s*g[2],q=p^g[3];
   if(q||x||y)o.push([0,x,y,q]);
 }return o}
const I=[0,0,0];
const eq=(a,b)=>a.every((v,i)=>v===b[i]);
function product(a,b){const s=a[2]?-1:1,x=a[0]+s*b[0],y=a[1]+s*b[1];if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y))throw Error("affine integer overflow");return [x,y,a[2]^b[2]];}
const inverse=a=>[a[2]?a[0]:-a[0],a[2]?a[1]:-a[1],a[2]];
const det=(x,y)=>BigInt(x[0])*BigInt(y[1])-BigInt(x[1])*BigInt(y[0]);
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let c=a%b;a=b;b=c}return a}
function model(gg){
 let t=gg.find(u=>u[2])||null;
 let V=gg.map(u=>u[2]?product(u,inverse(t)):u).filter(v=>v[0]||v[1]);
 if(!V.length)return {d:0,odd:!!t,contains:w=>{if(w[2]){if(!t)return false;w=product(w,inverse(t))}return !w[0]&&!w[1]}};
 let delta=0n;
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)delta=gcd(delta,det(V[i],V[j]));
 if(delta)return {d:2,odd:!!t,delta:String(delta),contains:w=>{if(w[2]){if(!t)return false;w=product(w,inverse(t))}return V.every(v=>det(v,w)%delta===0n)}};
 const v=V[0],g=gcd(BigInt(v[0]),BigInt(v[1]));
 const u=[Number(BigInt(v[0])/g),Number(BigInt(v[1])/g)];
 const j=u[0]===0?1:0,c=BigInt(u[j]);
 let l=0n;for(let w of V)l=gcd(l,BigInt(w[j])/c);
 return {d:1,odd:!!t,primitive:u,index:String(l),contains:w=>{if(w[2]){if(!t)return false;w=product(w,inverse(t))}return det(u,w)===0n&&BigInt(w[j])%(c*l)===0n}};
}
function typed(g){return [g[0],g[0]===0?[g[1],g[2],g[3]]:[0,0,1]]}
function generalFold(words){
 let np=1,S=[],hist=[0,0,0],oddInput=false;
 for(let w of words){
  let p=0,totalParity=0;
  for(let j=0;j<w.length;j++){
   let [i,v]=typed(w[j]);totalParity^=v[2];
   const q=j===w.length-1?0:np++;
   S.push({i,g:[],e:[[p,I],[q,v]]});p=q;
  }
  oddInput||=!!totalParity;
 }
 const initial={primary:np,secondary:S.length,edges:2*S.length};
 const par=Array.from({length:np},(_,i)=>i);
 function get(x){while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x}
 while(true){
  for(const s of S)for(const e of s.e)e[0]=get(e[0]);
  let revise=false, lookup=new Map();
  outer:for(let h=0;h<S.length;h++)for(const [p,l] of S[h].e){
   const k=p+"/"+S[h].i;
   if(!lookup.has(k)){lookup.set(k,[h,l]);continue}
   const [k0,l0]=lookup.get(k);
   if(k0===h)continue;
   // Gauge the second vertex by the label of the real path through p.
   const g=product(l0,inverse(l)),gi=inverse(g),A=S[k0],B=S[h];
   for(const v of B.g)A.g.push(product(product(g,v),gi));
   for(const [p0,v] of B.e)A.e.push([p0,product(g,v)]);
   S.splice(h,1);hist[0]++;revise=true;break outer;
  }
  if(revise)continue;
  loops:for(const s of S){
   let M=new Map;
   for(let k=0;k<s.e.length;k++){
    const [p,l]=s.e[k];if(!M.has(p)){M.set(p,l);continue}
    const v=product(M.get(p),inverse(l));
    if(!eq(v,I))s.g.push(v);
    s.e.splice(k,1);hist[1]++;revise=true;break loops;
   }
  }
  if(revise)continue;
  css:for(const s of S){
   const M=model(s.g);
   for(let j=0;j<s.e.length;j++)for(let k=j+1;k<s.e.length;k++){
    const [p,l]=s.e[j],[q,z]=s.e[k];
    if(M.contains(product(l,inverse(z)))){
      if(p===q)throw Error("duplicate edge survived");
      par[q]=p;hist[2]++;revise=true;break css;
    }
   }
  }
  if(!revise)break;
 }
 const primary=new Set(par.map((_,i)=>get(i))).size, secondary=S.length, edges=S.reduce((s,x)=>s+x.e.length,0);
 const free=edges-primary-secondary+1;
 if(free<0)throw Error("nonconnected subgroup graph");
 let z2=false,chi2=2-2*free,loc=[];
 for(let s of S){const {d,odd,delta,primitive,index}=model(s.g);if(d>0&&s.i!==0)throw Error("invalid finite vertex");
  if(d===2)z2=true;
  if(d>0)chi2-=2;else if(odd)chi2-=1;
  if(d||odd)loc.push({i:s.i,d,odd,delta,primitive,index,edges:s.e.length});
 }
 let parityRank=z2?null:oddInput?1-chi2:1-chi2/2;
 return {initial,final:{primary,secondary,edges,free},hist,loc,oddInput,z2,parityRank};
}
function selfTest(){
 const p=(x,y,t)=>[0,x,y,t],B=[1],C=[2];
 const tests=[
  [[],[false,0]],
  [[[B],[C]],[false,1]],
  [[[B],[p(1,0,0)]],[false,2]],
  [[[B,p(0,0,1),B],[B,p(0,0,1),B]],[false,0]],
  [[[p(0,0,1)],[p(1,0,1)],[p(0,1,1)],[B],[C]],[true,null]],
  [[[p(1,0,0)],[p(0,1,0)]],[true,null]]
 ];
 return tests.map(([ws,e])=>{const a=generalFold(ws);if(a.z2!==e[0]||a.parityRank!==e[1])throw Error("Fold test failed "+JSON.stringify({ws,a,e}));return [a.z2,a.parityRank]});
}



function run(){
 const turns=[1,1,-2,1,4,-3];
 const w=[3,4,5],t=[2],u=[6];
 const cutBases=[[[4,3],[5,3]],[[8,7],[1,7]],[[...w,...t],[...t,...w],[...u,...t]]];
 const read=a=>graphC(turns.reduce(pair,a).map(x=>aff[Math.abs(x)]));
 const expected=[
  [[22,23,46],[18,17,36,2],[6,10,4],2],
  [[21,22,44],[18,17,36,2],[5,8,3],2],
  [[84,86,172],[36,34,72,3],[52,100,48],3]
 ];
 const results=cutBases.map((basis,i)=>{
  const words=basis.map(read),f=generalFold(words);
  const r=[Object.values(f.initial),Object.values(f.final),f.hist,f.parityRank];
  if(JSON.stringify(r)!==JSON.stringify(expected[i]))throw Error("actual native cut group changed");
  if(f.loc.length || f.oddInput || f.z2)throw Error("a cut subgroup has a nontrivial typed local factor");
  return {words,...f};
 });
 return {turns,cutBases,results,selfTest:selfTest()};
}
module.exports={run};
